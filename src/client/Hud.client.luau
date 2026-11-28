-- Giao diện phía client: cảnh báo lộ bóng, viền đỏ khi quái lại gần, vệt bóng trên mặt nước,
-- đồng hồ chờ cứu, thông báo, xu và cảnh hù khi bị tóm.

local CollectionService = game:GetService("CollectionService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Config = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Config"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")

local player = Players.LocalPlayer
local FONT = Enum.Font.GothamBold
local rng = Random.new()

local gui = Instance.new("ScreenGui")
gui.Name = "ShadowHud"
gui.ResetOnSpawn = false
gui.IgnoreGuiInset = true
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
gui.Parent = player:WaitForChild("PlayerGui")

local function make(className, props, parent)
	local instance = Instance.new(className)
	for key, value in props do
		instance[key] = value
	end
	instance.Parent = parent
	return instance
end

local function round(instance, radius)
	make("UICorner", { CornerRadius = radius or UDim.new(0, 8) }, instance)
end

-- Viền đỏ khi quái ở gần ------------------------------------------------------

local vignette = make("CanvasGroup", {
	Name = "Danger",
	Size = UDim2.fromScale(1, 1),
	BackgroundTransparency = 1,
	GroupTransparency = 1,
}, gui)

local function edge(position, size, rotation)
	local frame = make("Frame", {
		Position = position,
		Size = size,
		BackgroundColor3 = Color3.fromRGB(150, 0, 0),
		BorderSizePixel = 0,
	}, vignette)
	make("UIGradient", { Rotation = rotation, Transparency = NumberSequence.new(0, 1) }, frame)
end
edge(UDim2.fromScale(0, 0), UDim2.fromScale(0.3, 1), 0)
edge(UDim2.fromScale(0.7, 0), UDim2.fromScale(0.3, 1), 180)
edge(UDim2.fromScale(0, 0), UDim2.fromScale(1, 0.3), 90)
edge(UDim2.fromScale(0, 0.7), UDim2.fromScale(1, 0.3), 270)

-- Cảnh báo lộ bóng -------------------------------------------------------------

local banner = make("TextLabel", {
	Name = "Exposed",
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 64),
	Size = UDim2.new(0.9, 0, 0, 40),
	BackgroundColor3 = Color3.fromRGB(24, 4, 4),
	BackgroundTransparency = 0.25,
	TextColor3 = Color3.fromRGB(255, 96, 72),
	Font = FONT,
	TextSize = 20,
	TextWrapped = true,
	Text = "◉  BÓNG CỦA BẠN ĐANG IN TRÊN MẶT NƯỚC",
	Visible = false,
}, gui)
make("UISizeConstraint", { MaxSize = Vector2.new(520, 40) }, banner)
round(banner)

-- Xu --------------------------------------------------------------------------

local coins = make("TextLabel", {
	Name = "Coins",
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -16, 0, 16),
	Size = UDim2.fromOffset(150, 36),
	BackgroundColor3 = Color3.fromRGB(20, 20, 18),
	BackgroundTransparency = 0.3,
	TextColor3 = Color3.fromRGB(255, 214, 120),
	Font = FONT,
	TextSize = 20,
	Text = "Xu: 0",
}, gui)
round(coins)

local function refreshCoins()
	coins.Text = "Xu: " .. tostring(player:GetAttribute("Coins") or 0)
end
player:GetAttributeChangedSignal("Coins"):Connect(refreshCoins)
refreshCoins()

-- Đồng hồ chờ cứu ---------------------------------------------------------------

local downed = make("TextLabel", {
	Name = "Downed",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.4),
	Size = UDim2.new(0.9, 0, 0, 80),
	BackgroundTransparency = 1,
	TextColor3 = Color3.fromRGB(255, 220, 200),
	TextStrokeTransparency = 0.3,
	Font = FONT,
	TextSize = 26,
	TextWrapped = true,
	Visible = false,
}, gui)

-- Thông báo -------------------------------------------------------------------

local toasts = make("Frame", {
	Name = "Toasts",
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -110),
	Size = UDim2.new(0.9, 0, 0, 220),
	BackgroundTransparency = 1,
}, gui)
make("UISizeConstraint", { MaxSize = Vector2.new(560, 220) }, toasts)
make("UIListLayout", {
	VerticalAlignment = Enum.VerticalAlignment.Bottom,
	HorizontalAlignment = Enum.HorizontalAlignment.Center,
	SortOrder = Enum.SortOrder.LayoutOrder,
	Padding = UDim.new(0, 6),
}, toasts)

local toastCount = 0
Remotes.Notify.OnClientEvent:Connect(function(text)
	toastCount += 1
	local toast = make("TextLabel", {
		LayoutOrder = toastCount,
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		BackgroundColor3 = Color3.fromRGB(16, 18, 20),
		BackgroundTransparency = 0.2,
		TextColor3 = Color3.fromRGB(236, 228, 210),
		Font = FONT,
		TextSize = 17,
		TextWrapped = true,
		Text = text,
	}, toasts)
	round(toast)
	make("UIPadding", {
		PaddingLeft = UDim.new(0, 12),
		PaddingRight = UDim.new(0, 12),
		PaddingTop = UDim.new(0, 8),
		PaddingBottom = UDim.new(0, 8),
	}, toast)

	local labels = {}
	for _, child in toasts:GetChildren() do
		if child:IsA("TextLabel") then
			table.insert(labels, child)
		end
	end
	if #labels > 4 then
		table.sort(labels, function(a, b)
			return a.LayoutOrder < b.LayoutOrder
		end)
		labels[1]:Destroy()
	end

	task.delay(4.5, function()
		if toast.Parent then
			local fade = TweenService:Create(toast, TweenInfo.new(0.5), { TextTransparency = 1, BackgroundTransparency = 1 })
			fade:Play()
			fade.Completed:Wait()
			toast:Destroy()
		end
	end)
end)

-- Cảnh hù khi bị tóm: màn hình đen, chi chít mắt mở to, rung, chớp đỏ -------------

local scare = make("Frame", {
	Name = "Jumpscare",
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.new(0, 0, 0),
	Visible = false,
	ZIndex = 50,
}, gui)
local scareEyes = {}
for _ = 1, 14 do
	local size = rng:NextInteger(26, 64)
	local eye = make("Frame", {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(rng:NextNumber(0.2, 0.8), rng:NextNumber(0.25, 0.75)),
		Size = UDim2.fromOffset(size, size),
		BackgroundColor3 = Color3.fromRGB(230, 235, 200),
		ZIndex = 51,
	}, scare)
	round(eye, UDim.new(0.5, 0))
	local pupil = make("Frame", {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
		Size = UDim2.fromScale(0.35, 0.35),
		BackgroundColor3 = Color3.new(0, 0, 0),
		ZIndex = 52,
	}, eye)
	round(pupil, UDim.new(0.5, 0))
	table.insert(scareEyes, { Frame = eye, Size = size })
end
local flash = make("Frame", {
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.fromRGB(200, 0, 0),
	BackgroundTransparency = 1,
	ZIndex = 60,
}, gui)

local function shakeCamera(duration)
	local character = player.Character
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if not humanoid then
		return
	end
	local started = os.clock()
	local connection
	connection = RunService.RenderStepped:Connect(function()
		local t = os.clock() - started
		if t > duration or not humanoid.Parent then
			humanoid.CameraOffset = Vector3.zero
			connection:Disconnect()
			return
		end
		local strength = (1 - t / duration) * 1.2
		humanoid.CameraOffset = Vector3.new(rng:NextNumber(-strength, strength), rng:NextNumber(-strength, strength), 0)
	end)
end

Remotes.Jumpscare.OnClientEvent:Connect(function()
	scare.Visible = true
	for _, eye in scareEyes do
		eye.Frame.Size = UDim2.fromOffset(eye.Size * 0.3, eye.Size * 0.3)
		TweenService:Create(
			eye.Frame,
			TweenInfo.new(0.35, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
			{ Size = UDim2.fromOffset(eye.Size * 1.6, eye.Size * 1.6) }
		):Play()
	end
	if Config.SoundIds.Jumpscare ~= "" then
		local sound = make("Sound", { SoundId = Config.SoundIds.Jumpscare, Volume = 1 }, gui)
		sound:Play()
		sound.Ended:Once(function()
			sound:Destroy()
		end)
	end
	shakeCamera(0.7)
	task.delay(0.45, function()
		scare.Visible = false
		flash.BackgroundTransparency = 0.1
		TweenService:Create(flash, TweenInfo.new(0.9), { BackgroundTransparency = 1 }):Play()
	end)
end)

-- Vệt bóng trên mặt nước (mọi người chơi đều thấy bóng của nhau) ------------------

local blobFolder = Instance.new("Folder")
blobFolder.Name = "ShadowBlobs"
blobFolder.Parent = workspace

local blobs = {}
local function getBlob(other)
	local blob = blobs[other]
	if not blob then
		blob = make("Part", {
			Name = "ShadowBlob",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(0.1, 3.4, 3.4),
			Anchored = true,
			CanCollide = false,
			CanQuery = false,
			CanTouch = false,
			CastShadow = false,
			Material = Enum.Material.SmoothPlastic,
			Color = Color3.new(0, 0, 0),
			Transparency = 1,
		}, blobFolder)
		blobs[other] = blob
	end
	return blob
end

Players.PlayerRemoving:Connect(function(other)
	if blobs[other] then
		blobs[other]:Destroy()
		blobs[other] = nil
	end
end)

-- Một chút ánh sáng quanh nhân vật để nhìn được đường (chỉ hiển thị, không ảnh hưởng luật bóng).
local function onCharacter(character)
	local root = character:WaitForChild("HumanoidRootPart", 10)
	if root then
		make("PointLight", {
			Name = "NightVision",
			Range = 12,
			Brightness = 0.5,
			Color = Color3.fromRGB(170, 190, 200),
			Shadows = false,
		}, root)
	end
end
player.CharacterAdded:Connect(onCharacter)
if player.Character then
	task.spawn(onCharacter, player.Character)
end

-- Cập nhật mỗi khung hình -------------------------------------------------------

RunService.RenderStepped:Connect(function()
	local now = os.clock()
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")

	local nearest = math.huge
	if root then
		for _, body in CollectionService:GetTagged("Monster") do
			local distance = (body.Position - root.Position).Magnitude
			if distance < nearest then
				nearest = distance
			end
		end
	end
	local exposed = player:GetAttribute("Exposed") == true
	local danger = math.clamp((32 - nearest) / 24, 0, 1)
	if exposed then
		danger = math.max(danger, 0.3)
	end
	local pulse = 0.8 + 0.2 * math.sin(now * (5 + danger * 7))
	vignette.GroupTransparency = 1 - danger * pulse * 0.9

	banner.Visible = exposed
	if exposed then
		banner.TextTransparency = 0.25 * (1 + math.sin(now * 10)) / 2
	end

	local downedUntil = player:GetAttribute("DownedUntil")
	if downedUntil then
		local remaining = math.max(0, math.ceil(downedUntil - workspace:GetServerTimeNow()))
		downed.Visible = true
		downed.Text = string.format("NÓ đã kéo bạn xuống nước!\nChờ đồng đội kéo lên: %d giây", remaining)
	else
		downed.Visible = false
	end

	for _, other in Players:GetPlayers() do
		local point = other:GetAttribute("ShadowPoint")
		if point then
			local blob = getBlob(other)
			blob.CFrame = CFrame.new(point + Vector3.new(0, 0.08, 0)) * CFrame.Angles(0, 0, math.rad(90))
			blob.Transparency = 0.3 + 0.1 * math.sin(now * 8)
		elseif blobs[other] then
			blobs[other].Transparency = 1
		end
	end
end)
