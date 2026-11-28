-- Sảnh chờ: 3 bục độ khó để lập nhóm (tối đa 4 người), quầy mua dụng cụ, biển hướng dẫn.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local MapBuilder = require(script.Parent.MapBuilder)
local Net = require(script.Parent.Net)
local PlayerData = require(script.Parent.PlayerData)

local Lobby = {}

local TICK = 0.25

local pads = {}
local callbacks

local function at(x, y, z)
	return Config.Lobby.Origin + Vector3.new(x, y, z)
end

local function billboard(adornee, text, offsetY)
	local gui = Instance.new("BillboardGui")
	gui.Size = UDim2.fromOffset(260, 110)
	gui.StudsOffset = Vector3.new(0, offsetY, 0)
	gui.AlwaysOnTop = false
	gui.LightInfluence = 0
	gui.MaxDistance = 80
	gui.Parent = adornee
	local label = Instance.new("TextLabel")
	label.Size = UDim2.fromScale(1, 1)
	label.BackgroundTransparency = 1
	label.TextColor3 = Color3.fromRGB(240, 230, 210)
	label.TextStrokeTransparency = 0.4
	label.TextScaled = true
	label.Font = Enum.Font.GothamBold
	label.Text = text
	label.Parent = gui
	return label
end

local function lampPost(parent, position)
	MapBuilder.part(parent, {
		Name = "LampPost",
		Size = Vector3.new(0.6, 9, 0.6),
		Position = position + Vector3.new(0, 4.5, 0),
		Material = Enum.Material.Metal,
		Color = Color3.fromRGB(40, 38, 36),
	})
	local bulb = MapBuilder.part(parent, {
		Name = "LampBulb",
		Size = Vector3.new(1.4, 1.4, 1.4),
		Position = position + Vector3.new(0, 9.5, 0),
		Material = Enum.Material.Neon,
		Color = Color3.fromRGB(255, 214, 150),
		CanCollide = false,
	})
	local light = Instance.new("PointLight")
	light.Range = 34
	light.Brightness = 1.6
	light.Color = Color3.fromRGB(255, 214, 150)
	light.Parent = bulb
end

local function shopStand(parent, position, itemKey, description, onBuy)
	local item = Config.Items[itemKey]
	local counter = MapBuilder.part(parent, {
		Name = "Shop_" .. itemKey,
		Size = Vector3.new(6, 3, 3),
		Position = position + Vector3.new(0, 1.5, 0),
		Material = Enum.Material.WoodPlanks,
		Color = Color3.fromRGB(96, 70, 46),
	})
	billboard(counter, string.format("%s — %d xu\n%s", item.DisplayName, item.Price, description), 4.5)
	local prompt = Instance.new("ProximityPrompt")
	prompt.ActionText = string.format("Mua (%d xu)", item.Price)
	prompt.ObjectText = item.DisplayName
	prompt.HoldDuration = 0.5
	prompt.RequiresLineOfSight = false
	prompt.Parent = counter
	prompt.Triggered:Connect(function(player)
		if callbacks.IsBusy(player) then
			return
		end
		if PlayerData.spend(player, item.Price) then
			onBuy(player)
			Net.notify(player, "Đã mua " .. item.DisplayName .. ". Dụng cụ sẽ có trong túi khi vào lượt chơi.")
		else
			Net.notify(player, "Không đủ xu. Thoát khỏi tàu để kiếm thêm.")
		end
	end)
end

local function build()
	local folder = Instance.new("Folder")
	folder.Name = "Lobby"
	folder.Parent = workspace

	MapBuilder.part(folder, {
		Name = "Deck",
		Size = Vector3.new(110, 2, 110),
		Position = at(0, -1, 0),
		Material = Enum.Material.WoodPlanks,
		Color = Color3.fromRGB(92, 70, 50),
	})
	for _, data in { { 0, 55 }, { 0, -55 }, { 55, 0 }, { -55, 0 } } do
		local alongX = data[1] == 0
		MapBuilder.part(folder, {
			Name = "Railing",
			Size = alongX and Vector3.new(110, 1.5, 0.6) or Vector3.new(0.6, 1.5, 110),
			Position = at(data[1], 0.75, data[2]),
			Material = Enum.Material.Metal,
			Color = Color3.fromRGB(60, 56, 50),
		})
		MapBuilder.part(folder, {
			Name = "InvisibleWall",
			Size = alongX and Vector3.new(110, 30, 1) or Vector3.new(1, 30, 110),
			Position = at(data[1], 15, data[2]),
			Transparency = 1,
		})
	end

	local spawn = Instance.new("SpawnLocation")
	spawn.Name = "LobbySpawn"
	spawn.Anchored = true
	spawn.Neutral = true
	spawn.Duration = 0
	spawn.Size = Vector3.new(10, 1, 10)
	spawn.Position = at(0, 0.5, -10)
	spawn.Material = Enum.Material.DiamondPlate
	spawn.Color = Color3.fromRGB(70, 70, 66)
	spawn.TopSurface = Enum.SurfaceType.Smooth
	spawn.Parent = folder

	for _, x in { -40, -14, 14, 40 } do
		for _, z in { -40, 0, 40 } do
			lampPost(folder, at(x, 0, z))
		end
	end

	local titlePosition = at(0, 12, -54)
	MapBuilder.sign(
		folder,
		CFrame.lookAt(titlePosition, titlePosition + Vector3.zAxis),
		Vector3.new(50, 12, 0.4),
		Config.GameName .. "\n" .. Config.GameNameVi,
		Color3.fromRGB(255, 214, 150)
	)
	local rulesPosition = at(-54, 8, 0)
	MapBuilder.sign(
		folder,
		CFrame.lookAt(rulesPosition, rulesPosition + Vector3.xAxis),
		Vector3.new(40, 12, 0.4),
		"CÁCH CHƠI\n"
			.. "1. Dưới nước có một sinh vật chỉ nhìn lên trên.\n"
			.. "2. Đứng dưới đèn mà bóng rơi xuống nước là nó thấy bạn.\n"
			.. "3. Đứng trên thùng thì bóng rơi lên thùng: an toàn.\n"
			.. "4. Bị tóm thì đồng đội giữ E để kéo bạn lên.\n"
			.. "5. Mở 2 van ở buồng máy rồi chạy lên boong."
	)

	-- Bục chọn độ khó.
	local order = {}
	for name, settings in Config.Difficulties do
		table.insert(order, { Name = name, Settings = settings })
	end
	table.sort(order, function(a, b)
		return a.Settings.Order < b.Settings.Order
	end)
	for i, entry in order do
		local pad = MapBuilder.part(folder, {
			Name = "Pad_" .. entry.Name,
			Size = Vector3.new(16, 0.6, 16),
			Position = at(-30 + (i - 1) * 30, 0.3, 25),
			Material = Enum.Material.Neon,
			Color = entry.Settings.Color,
			Transparency = 0.45,
		})
		local anchor = MapBuilder.part(folder, {
			Name = "PadLabel",
			Size = Vector3.new(1, 1, 1),
			Position = pad.Position + Vector3.new(0, 1, 0),
			Transparency = 1,
			CanCollide = false,
			CanQuery = false,
		})
		table.insert(pads, {
			Difficulty = entry.Name,
			Settings = entry.Settings,
			Part = pad,
			Label = billboard(anchor, "", 6),
			Members = {},
			Warned = {},
			Countdown = nil,
		})
	end

	shopStand(folder, at(-14, 0, -30), "Flash", "2 lần dùng. Làm quái lóa mắt 5 giây.", function(player)
		PlayerData.increment(player, "FlashUses", Config.Items.Flash.Uses)
	end)
	shopStand(folder, at(14, 0, -30), "Rope", "Kéo đồng đội lên từ xa 25 stud.", function(player)
		PlayerData.increment(player, "Ropes", 1)
	end)
end

local function isOnPad(pad, player)
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if not root or not humanoid or humanoid.Health <= 0 then
		return false
	end
	local rel = pad.Part.CFrame:PointToObjectSpace(root.Position)
	local half = pad.Part.Size / 2
	return math.abs(rel.X) <= half.X and math.abs(rel.Z) <= half.Z and rel.Y > 0 and rel.Y < 8
end

local function refreshLabel(pad)
	local settings = pad.Settings
	local status
	if pad.Countdown then
		status = string.format("Bắt đầu sau %d giây", math.ceil(pad.Countdown))
	else
		status = "Đứng vào để lập nhóm"
	end
	local lock = ""
	if settings.RequiredNormalWins > 0 then
		lock = string.format("\n(Cần thắng Thường %d lần)", settings.RequiredNormalWins)
	end
	pad.Label.Text = string.format(
		"%s · %d quái/phòng · %d xu%s\n%d/%d người\n%s",
		settings.DisplayName,
		settings.Monsters,
		settings.Reward,
		lock,
		#pad.Members,
		Config.Party.MaxSize,
		status
	)
end

local function update()
	for _, pad in pads do
		local present = {}
		for _, player in Players:GetPlayers() do
			if not callbacks.IsBusy(player) and isOnPad(pad, player) then
				local wins = PlayerData.get(player).NormalWins
				if wins >= pad.Settings.RequiredNormalWins then
					present[player] = true
				elseif not pad.Warned[player] then
					pad.Warned[player] = true
					Net.notify(
						player,
						string.format(
							"Độ khó %s mở khi bạn thắng Thường %d lần (hiện tại %d).",
							pad.Settings.DisplayName,
							pad.Settings.RequiredNormalWins,
							wins
						)
					)
				end
			else
				pad.Warned[player] = nil
			end
		end

		for i = #pad.Members, 1, -1 do
			if not present[pad.Members[i]] then
				table.remove(pad.Members, i)
			end
		end
		for player in present do
			if not table.find(pad.Members, player) and #pad.Members < Config.Party.MaxSize then
				table.insert(pad.Members, player)
			end
		end

		if #pad.Members > 0 then
			pad.Countdown = (pad.Countdown or Config.Party.Countdown) - TICK
			if pad.Countdown <= 0 then
				local members = pad.Members
				pad.Members = {}
				pad.Countdown = nil
				callbacks.StartRound(pad.Difficulty, members)
			end
		else
			pad.Countdown = nil
		end
		refreshLabel(pad)
	end
end

-- cb.IsBusy(player) -> bool, cb.StartRound(difficulty, players)
function Lobby.init(cb)
	callbacks = cb
	build()
	task.spawn(function()
		while true do
			task.wait(TICK)
			local ok, err = pcall(update)
			if not ok then
				warn("[Lobby] " .. tostring(err))
			end
		end
	end)
end

return Lobby
