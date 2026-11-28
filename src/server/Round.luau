-- Một lượt chơi của một nhóm: dựng map riêng, quét bóng, điều khiển quái, cứu người, thoát, trả thưởng.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Items = require(script.Parent.Items)
local MapBuilder = require(script.Parent.MapBuilder)
local Monster = require(script.Parent.Monster)
local Net = require(script.Parent.Net)
local PlayerData = require(script.Parent.PlayerData)
local ShadowSensor = require(script.Parent.ShadowSensor)
local Theme = require(ReplicatedStorage.Shared.Theme)

local ROOM_MODULES = {
	require(script.Parent.Rooms.CargoHold),
	require(script.Parent.Rooms.SwingingLamps),
	require(script.Parent.Rooms.BreakerRoom),
	require(script.Parent.Rooms.EngineRoom),
}

local SCAN_INTERVAL = 0.1

local Round = {}
Round.__index = Round

local function getCharacterParts(player)
	local character = player.Character
	if not character then
		return nil, nil
	end
	return character:FindFirstChild("HumanoidRootPart"), character:FindFirstChildOfClass("Humanoid")
end

local ROUND_ATTRIBUTES = { "Exposed", "ShadowPoint", "DownedUntil", "RoundId", "Room", "RoomCount", "RoomName", "Objective" }

local function clearAttributes(player)
	for _, name in ROUND_ATTRIBUTES do
		player:SetAttribute(name, nil)
	end
end

-- Dấu "KÉO LÊN" nổi trên đầu người bị tóm để đồng đội tìm thấy, nhìn xuyên tường.
local function makeDownedMarker(root, displayName)
	local gui = Instance.new("BillboardGui")
	gui.Name = "DownedMarker"
	gui.Size = UDim2.fromOffset(150, 46)
	gui.StudsOffset = Vector3.new(0, 4, 0)
	gui.AlwaysOnTop = true
	gui.LightInfluence = 0
	gui.MaxDistance = 150
	gui.Adornee = root

	local card = Instance.new("Frame")
	card.Size = UDim2.fromScale(1, 1)
	card.BackgroundColor3 = Theme.Color.Ink
	card.BackgroundTransparency = 0.15
	card.Parent = gui
	local corner = Instance.new("UICorner")
	corner.CornerRadius = Theme.Radius
	corner.Parent = card
	local stroke = Instance.new("UIStroke")
	stroke.Color = Theme.Color.Danger
	stroke.Thickness = 1.5
	stroke.Parent = card

	local title = Instance.new("TextLabel")
	title.Size = UDim2.new(1, 0, 0.55, 0)
	title.BackgroundTransparency = 1
	title.FontFace = Theme.Font.Display
	title.TextColor3 = Theme.Color.Danger
	title.TextSize = 18
	title.Text = "KÉO LÊN"
	title.Parent = card
	local name = Instance.new("TextLabel")
	name.Size = UDim2.new(1, -12, 0.45, 0)
	name.Position = UDim2.new(0, 6, 0.5, 0)
	name.BackgroundTransparency = 1
	name.FontFace = Theme.Font.Body
	name.TextColor3 = Theme.Color.Text
	name.TextSize = 14
	name.TextTruncate = Enum.TextTruncate.AtEnd
	name.Text = displayName
	name.Parent = card

	gui.Parent = root
	return gui
end

function Round.new(slot, difficulty, players, callbacks)
	local self = setmetatable({}, Round)
	self.Slot = slot
	self.Difficulty = difficulty
	self.Settings = Config.Difficulties[difficulty]
	self.Callbacks = callbacks
	self.Origin = Vector3.new(slot * Config.Room.RoundSpacing, 0, 0)
	self.Rng = Random.new()
	self.Rooms = {}
	self.Players = {}
	self.Decoys = {}
	self.SensorTimer = 0
	self.Finished = false

	self.Folder = Instance.new("Folder")
	self.Folder.Name = "Round" .. slot
	self.Folder.Parent = workspace
	self.DecoyFolder = Instance.new("Folder")
	self.DecoyFolder.Name = "Decoys"
	self.DecoyFolder.Parent = self.Folder

	self:buildRooms()
	for index, player in players do
		self:addPlayer(player, index)
	end
	self:notifyAll(
		string.format(
			"Độ khó %s: %d quái mỗi phòng. Đi trong bóng tối, đừng để bóng rơi xuống nước.",
			self.Settings.DisplayName,
			self.Settings.Monsters
		),
		"warning"
	)
	return self
end

function Round:buildRooms()
	for index, roomModule in ROOM_MODULES do
		local origin = self.Origin + Vector3.new(0, 0, (index - 1) * Config.Room.Length)
		local ctx = MapBuilder.room(self.Folder, origin, index, {
			Name = roomModule.Name,
			BackWall = index == 1,
			Door = roomModule.Door,
		})
		ctx.Index = index
		ctx.Rng = self.Rng
		ctx.Round = self
		ctx.DisplayName = roomModule.DisplayName
		ctx.Objective = roomModule.Objective
		ctx.Exposures = {}
		ctx.Swimmers = {}
		ctx.Monsters = {}
		ctx.Room = roomModule.build(ctx) or {}
		for _ = 1, self.Settings.Monsters do
			table.insert(ctx.Monsters, Monster.new(ctx, self, self.Settings.HuntSpeed))
		end
		self.Rooms[index] = ctx
	end
end

function Round:addPlayer(player, index)
	local root, humanoid = getCharacterParts(player)
	if not root or not humanoid or humanoid.Health <= 0 then
		return
	end
	local info = { State = "Alive", Rescues = 0, Connections = {} }
	self.Players[player] = info

	local spawn = self.Origin + Vector3.new(-9 + (index - 1) * 6, Config.Room.DeckTop + 3, 5)
	player.Character:PivotTo(CFrame.lookAt(spawn, spawn + Vector3.zAxis))
	humanoid.WalkSpeed = Config.Player.WalkSpeed
	humanoid.UseJumpPower = true
	humanoid.JumpPower = Config.Player.JumpPower
	player:SetAttribute("RoundId", self.Slot)
	player:SetAttribute("RoomCount", #self.Rooms)

	table.insert(
		info.Connections,
		humanoid.Died:Connect(function()
			self:eliminate(player, false)
		end)
	)
	self:giveTools(player)
end

function Round:giveTools(player)
	local data = PlayerData.get(player)
	if data.FlashUses > 0 then
		Items.giveTool(player, "Flash", data.FlashUses, function(tool)
			self:useFlash(player, tool)
		end)
	end
	local permanentRope = PlayerData.ownsPass(player, "PermanentRope")
	if permanentRope or data.Ropes > 0 then
		Items.giveTool(player, "Rope", permanentRope and -1 or data.Ropes, function(tool)
			self:useRope(player, tool)
		end)
	end
end

function Round:isAlive(player)
	local info = self.Players[player]
	return info ~= nil and info.State == "Alive"
end

function Round:notifyAll(text, kind)
	for player, info in self.Players do
		if info.State == "Alive" or info.State == "Downed" then
			Net.notify(player, text, kind)
		end
	end
end

function Round:roomAt(position)
	local rel = position - self.Origin
	local index = math.floor(rel.Z / Config.Room.Length) + 1
	if math.abs(rel.X) > Config.Room.Width / 2 + 2 then
		return nil
	end
	return self.Rooms[index]
end

-- Quét bóng của mọi người chơi và mồi nhử, 10 lần mỗi giây.
function Round:scan()
	local ignore = { self.DecoyFolder }
	for player in self.Players do
		if player.Character then
			table.insert(ignore, player.Character)
		end
	end
	for _, ctx in self.Rooms do
		ctx.Exposures = {}
		ctx.Swimmers = {}
	end

	for player, info in self.Players do
		local point = nil
		if info.State == "Alive" then
			local root, humanoid = getCharacterParts(player)
			local ctx = root and humanoid and self:roomAt(root.Position)
			if ctx then
				player:SetAttribute("Room", ctx.Index)
				player:SetAttribute("RoomName", ctx.DisplayName)
				player:SetAttribute("Objective", ctx.Objective)
				local inWater = ShadowSensor.inWater(ctx.Water, root.Position)
				humanoid.WalkSpeed = inWater and Config.Player.WaterSpeed or Config.Player.WalkSpeed
				if inWater then
					table.insert(ctx.Swimmers, { Player = player, Position = root.Position })
				end
				point = ShadowSensor.find(ctx.Lamps, root.Position, ctx.Water, ignore)
				if point then
					table.insert(ctx.Exposures, { Player = player, Point = point })
				end
			end
		end
		if info.State == "Alive" then
			player:SetAttribute("Exposed", point ~= nil)
			player:SetAttribute("ShadowPoint", point)
		end
	end

	for _, decoy in self.Decoys do
		if decoy.Floating and decoy.Part.Parent then
			local point = ShadowSensor.find(decoy.Ctx.Lamps, decoy.Part.Position, decoy.Ctx.Water, ignore)
			if point then
				table.insert(decoy.Ctx.Exposures, { Decoy = decoy, Point = point })
			end
		end
	end
end

function Round:step(dt)
	if self.Finished then
		return
	end
	local now = os.clock()

	self.SensorTimer -= dt
	if self.SensorTimer <= 0 then
		self.SensorTimer = SCAN_INTERVAL
		self:scan()
	end

	for _, ctx in self.Rooms do
		if ctx.Room.update then
			ctx.Room.update(dt, now)
		end
		for _, monster in ctx.Monsters do
			monster:update(dt, now, ctx.Exposures, ctx.Swimmers)
		end
	end

	self:updateDecoys(now)

	local alive, downed = 0, 0
	for player, info in self.Players do
		if info.State == "Downed" and now >= info.DownedUntil then
			self:eliminate(player, true)
		end
		if info.State == "Alive" then
			alive += 1
		elseif info.State == "Downed" then
			downed += 1
		end
	end

	-- Không còn ai đứng được để cứu: cả nhóm thua.
	if alive == 0 and downed > 0 then
		for player, info in self.Players do
			if info.State == "Downed" then
				self:eliminate(player, true)
			end
		end
	end
	if alive == 0 then
		self:finish()
	end
end

-- Mồi nhử -------------------------------------------------------------------

function Round:giveDriftwood(player)
	if not self:isAlive(player) then
		return
	end
	local max = Config.Items.Driftwood.MaxCarry
	local tool = Items.find(player, "Driftwood")
	if tool then
		if tool:GetAttribute("Count") >= max then
			Net.notify(player, string.format("Bạn đã mang đủ %d mảnh gỗ.", max))
			return
		end
		tool:SetAttribute("Count", max)
		Items.refreshName(tool)
	else
		Items.giveTool(player, "Driftwood", max, function(t)
			self:throwDriftwood(player, t)
		end)
	end
	Net.notify(player, "Đã nhặt mảnh gỗ. Ném xuống chỗ nước có đèn: bóng của nó sẽ dụ quái đi.")
end

function Round:throwDriftwood(player, tool)
	local root = getCharacterParts(player)
	if not root or not self:isAlive(player) or not Items.consume(tool) then
		return
	end
	local plank = MapBuilder.part(self.DecoyFolder, {
		Name = "Driftwood",
		Size = Vector3.new(3, 0.5, 1.2),
		CFrame = root.CFrame * CFrame.new(0, 1.5, -2.5),
		Material = Enum.Material.WoodPlanks,
		Color = MapBuilder.Colors.Wood,
		Anchored = false,
	})
	plank.AssemblyLinearVelocity = root.CFrame.LookVector * Config.Items.Driftwood.ThrowSpeed + Vector3.new(0, 22, 0)
	plank:SetNetworkOwner(nil)
	table.insert(self.Decoys, { Part = plank, Floating = false, Expires = os.clock() + 12 })
end

function Round:destroyDecoy(decoy)
	decoy.Expires = 0
end

function Round:updateDecoys(now)
	for i = #self.Decoys, 1, -1 do
		local decoy = self.Decoys[i]
		local plank = decoy.Part
		local remove = now >= decoy.Expires or not plank.Parent or plank.Position.Y < self.Origin.Y - 20
		if not remove and not decoy.Floating then
			local ctx = self:roomAt(plank.Position)
			if ctx and ShadowSensor.inWater(ctx.Water, plank.Position) then
				decoy.Floating = true
				decoy.Ctx = ctx
				decoy.Expires = now + Config.Items.Driftwood.DecoyTime
				plank.Anchored = true
				local top = ShadowSensor.waterTop(ctx.Water)
				plank.CFrame = CFrame.new(plank.Position.X, top + 0.15, plank.Position.Z)
					* CFrame.Angles(0, self.Rng:NextNumber(0, 2 * math.pi), 0)
			end
		end
		if remove then
			plank:Destroy()
			table.remove(self.Decoys, i)
		end
	end
end

-- Dụng cụ mua bằng xu --------------------------------------------------------

function Round:useFlash(player, tool)
	local root = getCharacterParts(player)
	if not root or not self:isAlive(player) or not Items.consume(tool) then
		return
	end
	PlayerData.increment(player, "FlashUses", -1)

	local burst = Instance.new("PointLight")
	burst.Brightness = 8
	burst.Range = 40
	burst.Color = Color3.fromRGB(235, 240, 255)
	burst.Parent = root
	task.delay(0.25, function()
		burst:Destroy()
	end)

	local now = os.clock()
	local stunned = 0
	for _, ctx in self.Rooms do
		for _, monster in ctx.Monsters do
			if (monster:getPosition() - root.Position).Magnitude <= Config.Items.Flash.Radius then
				monster:stun(now)
				stunned += 1
			end
		end
	end
	if stunned > 0 then
		Net.notify(player, string.format("Quái bị lóa mắt trong %d giây!", Config.Monster.StunTime), "success")
	else
		Net.notify(player, "Không có quái nào trong tầm chói.")
	end
end

function Round:useRope(player, tool)
	local root = getCharacterParts(player)
	if not root or not self:isAlive(player) then
		return
	end
	local target, bestDistance = nil, Config.Downed.RopeRange
	for other, info in self.Players do
		if other ~= player and info.State == "Downed" then
			local otherRoot = getCharacterParts(other)
			if otherRoot then
				local distance = (otherRoot.Position - root.Position).Magnitude
				if distance <= bestDistance then
					target, bestDistance = other, distance
				end
			end
		end
	end
	if not target then
		Net.notify(player, "Không có đồng đội nào bị kéo xuống ở gần.")
		return
	end
	local infinite = tool:GetAttribute("Count") == -1
	if not Items.consume(tool) then
		return
	end
	if not infinite then
		PlayerData.increment(player, "Ropes", -1)
	end
	self:rescue(target, player)
end

-- Bị tóm, được cứu, bị loại, thoát ------------------------------------------

function Round:downPlayer(player, monster)
	local info = self.Players[player]
	if not info or info.State ~= "Alive" then
		return
	end
	local root, humanoid = getCharacterParts(player)
	if not root or not humanoid then
		return
	end
	local now = os.clock()
	monster:onGrab(now)

	info.State = "Downed"
	info.DownedUntil = now + Config.Downed.Duration
	player:SetAttribute("Exposed", false)
	player:SetAttribute("ShadowPoint", nil)
	player:SetAttribute("DownedUntil", workspace:GetServerTimeNow() + Config.Downed.Duration)

	humanoid:UnequipTools()
	humanoid.WalkSpeed = 0
	humanoid.JumpPower = 0
	local position = monster:getPosition()
	local top = ShadowSensor.waterTop(monster.Ctx.Water)
	root.Anchored = true
	player.Character:PivotTo(CFrame.new(position.X, top - 1, position.Z))

	local prompt = Instance.new("ProximityPrompt")
	prompt.Name = "RescuePrompt"
	prompt.ActionText = "Kéo lên"
	prompt.ObjectText = player.DisplayName
	prompt.HoldDuration = Config.Downed.RescueHold
	prompt.MaxActivationDistance = Config.Downed.RescueDistance
	prompt.RequiresLineOfSight = false
	prompt.Parent = root
	prompt.Triggered:Connect(function(rescuer)
		if rescuer ~= player and self:isAlive(rescuer) then
			self:rescue(player, rescuer)
		end
	end)
	info.Prompt = prompt
	info.Marker = makeDownedMarker(root, player.DisplayName)

	Net.jumpscare(player)
	self:notifyAll(player.DisplayName .. " bị kéo xuống nước! Giữ E cạnh bạn ấy để kéo lên.", "danger")
end

function Round:rescue(player, rescuer)
	local info = self.Players[player]
	if not info or info.State ~= "Downed" then
		return
	end
	info.State = "Alive"
	if info.Prompt then
		info.Prompt:Destroy()
		info.Prompt = nil
	end
	if info.Marker then
		info.Marker:Destroy()
		info.Marker = nil
	end
	player:SetAttribute("DownedUntil", nil)

	local root, humanoid = getCharacterParts(player)
	if root and humanoid then
		-- Đưa về bến đầu của phòng đang đứng.
		local ctx = self:roomAt(root.Position) or self.Rooms[1]
		root.Anchored = false
		local spawn = ctx.at(self.Rng:NextNumber(-8, 8), Config.Room.DeckTop + 3, 5)
		player.Character:PivotTo(CFrame.lookAt(spawn, spawn + Vector3.zAxis))
		humanoid.WalkSpeed = Config.Player.WalkSpeed
		humanoid.JumpPower = Config.Player.JumpPower
	end

	local rescuerInfo = self.Players[rescuer]
	if rescuerInfo then
		rescuerInfo.Rescues += 1
	end
	self:notifyAll(rescuer.DisplayName .. " đã kéo " .. player.DisplayName .. " lên bến!", "success")
end

function Round:release(player, info)
	for _, connection in info.Connections do
		connection:Disconnect()
	end
	info.Connections = {}
	if info.Prompt then
		info.Prompt:Destroy()
		info.Prompt = nil
	end
	if info.Marker then
		info.Marker:Destroy()
		info.Marker = nil
	end
	clearAttributes(player)
	self.Callbacks.OnPlayerReleased(player)
end

function Round:reward(player, escaped)
	local info = self.Players[player]
	local coins
	if escaped then
		coins = self.Settings.Reward + info.Rescues * Config.Rewards.RescueBonus
		if self.Difficulty == "Normal" then
			PlayerData.increment(player, "NormalWins", 1)
		end
	else
		coins = Config.Rewards.Consolation
	end
	if PlayerData.ownsPass(player, "DoubleCoins") then
		coins *= 2
	end
	PlayerData.addCoins(player, coins)
	return coins
end

-- reload = true: đưa nhân vật về sảnh ngay. false: nhân vật đã chết, Roblox tự hồi sinh ở sảnh.
function Round:eliminate(player, reload)
	local info = self.Players[player]
	if not info or (info.State ~= "Alive" and info.State ~= "Downed") then
		return
	end
	info.State = "Eliminated"
	self:release(player, info)
	local coins = self:reward(player, false)
	Net.notify(player, string.format("NÓ đã kéo bạn xuống đáy tàu. Nhận %d xu. Về sảnh chờ...", coins), "danger")
	self:notifyAll(player.DisplayName .. " đã bị loại.", "danger")
	if reload then
		task.spawn(function()
			if player.Parent then
				player:LoadCharacter()
			end
		end)
	end
end

function Round:escape(player)
	local info = self.Players[player]
	if not info or info.State ~= "Alive" then
		return
	end
	info.State = "Escaped"
	self:release(player, info)
	local coins = self:reward(player, true)
	Net.notify(player, string.format("Bạn đã thoát lên boong! Nhận %d xu.", coins), "success")
	self:notifyAll(player.DisplayName .. " đã thoát lên boong!", "success")
	task.spawn(function()
		if player.Parent then
			player:LoadCharacter()
		end
	end)
end

function Round:removePlayer(player)
	local info = self.Players[player]
	if not info then
		return
	end
	for _, connection in info.Connections do
		connection:Disconnect()
	end
	self.Players[player] = nil
end

function Round:finish()
	if self.Finished then
		return
	end
	self.Finished = true
	for player, info in self.Players do
		if info.State == "Alive" or info.State == "Downed" then
			self:eliminate(player, true)
		end
	end
	self.Folder:Destroy()
	self.Callbacks.OnFinished(self)
end

return Round
