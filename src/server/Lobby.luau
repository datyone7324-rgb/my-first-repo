-- Sảnh chờ: 3 bục độ khó để lập nhóm (tối đa 4 người), quầy mua dụng cụ, biển hướng dẫn.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Theme = require(ReplicatedStorage.Shared.Theme)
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

-- Thẻ nổi trong không gian 3D. Kích thước tính bằng stud nên đứng xa thì nhỏ lại,
-- đứng gần không bị phình to che màn hình (lỗi của bản trước).
local function worldCard(adornee, size, offsetY, accent)
	local gui = Instance.new("BillboardGui")
	gui.Name = "Card"
	gui.Size = UDim2.fromScale(size.X, size.Y)
	gui.StudsOffsetWorldSpace = Vector3.new(0, offsetY, 0)
	gui.LightInfluence = 0
	gui.MaxDistance = 90
	gui.Adornee = adornee
	gui.Parent = adornee

	local card = Instance.new("Frame")
	card.Size = UDim2.fromScale(1, 1)
	card.BackgroundColor3 = Theme.Color.Ink
	card.BackgroundTransparency = 0.12
	card.Parent = gui
	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(0.08, 0)
	corner.Parent = card
	local stroke = Instance.new("UIStroke")
	stroke.Color = accent or Theme.Color.Brass
	stroke.Thickness = 2
	stroke.Transparency = 0.35
	stroke.Parent = card
	local padding = Instance.new("UIPadding")
	padding.PaddingLeft = UDim.new(0.06, 0)
	padding.PaddingRight = UDim.new(0.06, 0)
	padding.PaddingTop = UDim.new(0.08, 0)
	padding.PaddingBottom = UDim.new(0.08, 0)
	padding.Parent = card
	return card
end

-- Một dòng chữ trong thẻ: chiếm dải [top, top + height] theo chiều cao thẻ, chữ tự co vừa.
local function cardText(card, top, height, font, color, maxSize, text)
	local label = Instance.new("TextLabel")
	label.Position = UDim2.fromScale(0, top)
	label.Size = UDim2.fromScale(1, height)
	label.BackgroundTransparency = 1
	label.FontFace = font
	label.TextColor3 = color
	label.TextScaled = true
	label.TextWrapped = true
	label.Text = text or ""
	label.Parent = card
	local constraint = Instance.new("UITextSizeConstraint")
	constraint.MaxTextSize = maxSize
	constraint.Parent = label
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

	local card = worldCard(counter, Vector2.new(7, 3.6), 3.8)
	cardText(card, 0, 0.32, Theme.Font.Display, Theme.Color.Text, 40, item.DisplayName)
	cardText(card, 0.36, 0.22, Theme.Font.BodyBold, Theme.Color.Lamp, 30, string.format("%d xu", item.Price))
	cardText(card, 0.64, 0.36, Theme.Font.Body, Theme.Color.TextMuted, 24, description)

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
			Net.notify(player, "Đã mua " .. item.DisplayName .. ". Dụng cụ sẽ có trong túi khi vào lượt chơi.", "success")
		else
			local missing = item.Price - PlayerData.get(player).Coins
			Net.notify(player, string.format("Còn thiếu %d xu. Thoát khỏi tàu để kiếm thêm.", missing), "warning")
		end
	end)
end

local function padCard(pad, anchor)
	local settings = pad.Settings
	local card = worldCard(anchor, Vector2.new(11, 5.6), 5.5, settings.Color)
	cardText(card, 0, 0.3, Theme.Font.Display, settings.Color, 64, settings.DisplayName)
	cardText(
		card,
		0.32,
		0.16,
		Theme.Font.Body,
		Theme.Color.TextMuted,
		26,
		string.format("%d quái mỗi phòng · Thưởng %d xu", settings.Monsters, settings.Reward)
	)

	-- 4 chấm = 4 chỗ trong nhóm.
	local row = Instance.new("Frame")
	row.Position = UDim2.fromScale(0, 0.53)
	row.Size = UDim2.fromScale(1, 0.13)
	row.BackgroundTransparency = 1
	row.Parent = card
	local layout = Instance.new("UIListLayout")
	layout.FillDirection = Enum.FillDirection.Horizontal
	layout.HorizontalAlignment = Enum.HorizontalAlignment.Center
	layout.VerticalAlignment = Enum.VerticalAlignment.Center
	layout.Padding = UDim.new(0.03, 0)
	layout.Parent = row
	pad.Dots = {}
	for i = 1, Config.Party.MaxSize do
		local dot = Instance.new("Frame")
		dot.LayoutOrder = i
		dot.Size = UDim2.fromScale(1, 1)
		dot.SizeConstraint = Enum.SizeConstraint.RelativeYY
		dot.BackgroundColor3 = Theme.Color.InkRaised
		dot.Parent = row
		local corner = Instance.new("UICorner")
		corner.CornerRadius = UDim.new(0.5, 0)
		corner.Parent = dot
		local stroke = Instance.new("UIStroke")
		stroke.Color = settings.Color
		stroke.Thickness = 1.5
		stroke.Transparency = 0.3
		stroke.Parent = dot
		pad.Dots[i] = dot
	end

	pad.Status = cardText(card, 0.72, 0.28, Theme.Font.Label, Theme.Color.Text, 40)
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
	MapBuilder.sign(folder, CFrame.lookAt(titlePosition, titlePosition + Vector3.zAxis), Vector3.new(44, 11, 0.4), {
		Title = Config.GameName,
		Body = Config.GameNameVi,
	})
	local rulesPosition = at(-54, 8, 0)
	MapBuilder.sign(folder, CFrame.lookAt(rulesPosition, rulesPosition + Vector3.xAxis), Vector3.new(36, 14, 0.4), {
		Title = "CÁCH CHƠI",
		Body = "1. Dưới nước có một sinh vật chỉ nhìn lên trên.\n"
			.. "2. Đứng dưới đèn mà bóng rơi xuống nước là nó thấy bạn.\n"
			.. "3. Đứng trên thùng thì bóng rơi lên thùng, an toàn.\n"
			.. "4. Bị tóm thì đồng đội giữ E để kéo bạn lên.\n"
			.. "5. Mở 2 van ở buồng máy rồi chạy lên boong.",
	})

	-- Bục chọn độ khó.
	local order = {}
	for name, settings in Config.Difficulties do
		table.insert(order, { Name = name, Settings = settings })
	end
	table.sort(order, function(a, b)
		return a.Settings.Order < b.Settings.Order
	end)
	for i, entry in order do
		local padPart = MapBuilder.part(folder, {
			Name = "Pad_" .. entry.Name,
			Size = Vector3.new(16, 0.6, 16),
			Position = at(-30 + (i - 1) * 30, 0.3, 25),
			Material = Enum.Material.Neon,
			Color = entry.Settings.Color,
			Transparency = 0.55,
		})
		local anchor = MapBuilder.part(folder, {
			Name = "PadLabel",
			Size = Vector3.new(1, 1, 1),
			Position = padPart.Position + Vector3.new(0, 1, 0),
			Transparency = 1,
			CanCollide = false,
			CanQuery = false,
		})
		local pad = {
			Difficulty = entry.Name,
			Settings = entry.Settings,
			Part = padPart,
			Members = {},
			Warned = {},
			Countdown = nil,
		}
		padCard(pad, anchor)
		table.insert(pads, pad)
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

local function refreshCard(pad)
	local settings = pad.Settings
	for i, dot in pad.Dots do
		dot.BackgroundColor3 = i <= #pad.Members and settings.Color or Theme.Color.InkRaised
	end
	if pad.Countdown then
		pad.Status.Text = string.format("Vào tàu sau %d", math.ceil(pad.Countdown))
		pad.Status.TextColor3 = Theme.Color.Lamp
	elseif settings.RequiredNormalWins > 0 then
		pad.Status.Text = string.format("Mở khi thắng Thường %d lần", settings.RequiredNormalWins)
		pad.Status.TextColor3 = Theme.Color.TextMuted
	else
		pad.Status.Text = "Đứng lên bục để lập nhóm"
		pad.Status.TextColor3 = Theme.Color.Text
	end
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
							"Độ khó %s mở khi bạn thắng Thường %d lần (bạn đã thắng %d).",
							pad.Settings.DisplayName,
							pad.Settings.RequiredNormalWins,
							wins
						),
						"warning"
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
		refreshCard(pad)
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
