-- Giao diện phía người chơi.
--   Trên giữa: thẻ phòng + nhiệm vụ, chỉ báo con mắt (ẩn trong tối / lộ bóng).
--   Trên phải: xu, có hiệu ứng +N khi nhận thêm.
--   Bên trái: đồng đội và trạng thái của họ.
--   Giữa: thẻ đếm ngược khi bị tóm. Dưới: thông báo có vạch màu theo loại.
--   Toàn màn hình: viền đỏ khi quái lại gần, cảnh hù khi bị tóm.
-- Màu và font lấy từ ReplicatedStorage.Shared.Theme.

local CollectionService = game:GetService("CollectionService")
local GuiService = game:GetService("GuiService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Config = require(Shared:WaitForChild("Config"))
local Theme = require(Shared:WaitForChild("Theme"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")

local player = Players.LocalPlayer
local C = Theme.Color
local F = Theme.Font
local rng = Random.new()

local function reducedMotion()
	local ok, value = pcall(function()
		return GuiService.ReducedMotionEnabled
	end)
	return ok and value == true
end

local function make(className, props, parent)
	local instance = Instance.new(className)
	for key, value in props do
		instance[key] = value
	end
	instance.Parent = parent
	return instance
end

local function corner(parent, radius)
	return make("UICorner", { CornerRadius = radius or Theme.Radius }, parent)
end

local function stroke(parent, color, transparency)
	return make("UIStroke", {
		Color = color or C.Brass,
		Thickness = 1,
		Transparency = transparency or Theme.StrokeTransparency,
		ApplyStrokeMode = Enum.ApplyStrokeMode.Border,
	}, parent)
end

local function padding(parent, vertical, horizontal)
	return make("UIPadding", {
		PaddingTop = UDim.new(0, vertical),
		PaddingBottom = UDim.new(0, vertical),
		PaddingLeft = UDim.new(0, horizontal),
		PaddingRight = UDim.new(0, horizontal),
	}, parent)
end

local function list(parent, direction, gap, horizontalAlign, verticalAlign)
	return make("UIListLayout", {
		FillDirection = direction,
		Padding = UDim.new(0, gap),
		HorizontalAlignment = horizontalAlign or Enum.HorizontalAlignment.Left,
		VerticalAlignment = verticalAlign or Enum.VerticalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
	}, parent)
end

-- Thẻ nền tối, viền đồng thau, tự co theo nội dung.
local function card(parent, props)
	local frame = make("Frame", {
		AutomaticSize = Enum.AutomaticSize.XY,
		Size = UDim2.fromOffset(0, 0),
		BackgroundColor3 = C.Ink,
		BackgroundTransparency = 0.15,
	}, parent)
	for key, value in props or {} do
		frame[key] = value
	end
	corner(frame)
	return frame, stroke(frame)
end

local function text(parent, props)
	local label = make("TextLabel", {
		AutomaticSize = Enum.AutomaticSize.XY,
		Size = UDim2.fromOffset(0, 0),
		BackgroundTransparency = 1,
		FontFace = F.Body,
		TextSize = Theme.TextSize.Body,
		TextColor3 = C.Text,
	}, parent)
	for key, value in props do
		label[key] = value
	end
	return label
end

local gui = make("ScreenGui", {
	Name = "ShadowHud",
	ResetOnSpawn = false,
	IgnoreGuiInset = true,
	ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
}, player:WaitForChild("PlayerGui"))

-- Co giao diện trên màn hình nhỏ (điện thoại), phóng nhẹ trên màn hình lớn.
local uiScale = make("UIScale", {}, gui)
local function rescale()
	local viewport = workspace.CurrentCamera.ViewportSize
	uiScale.Scale = math.clamp(math.min(viewport.X / 1280, viewport.Y / 720), 0.72, 1.15)
end
workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(rescale)
rescale()

-- Viền đỏ khi quái ở gần ------------------------------------------------------

local vignette = make("CanvasGroup", {
	Name = "Danger",
	Size = UDim2.fromScale(1, 1),
	BackgroundTransparency = 1,
	GroupTransparency = 1,
	ZIndex = 0,
}, gui)
for _, spec in {
	{ UDim2.fromScale(0, 0), UDim2.fromScale(0.28, 1), 0 },
	{ UDim2.fromScale(0.72, 0), UDim2.fromScale(0.28, 1), 180 },
	{ UDim2.fromScale(0, 0), UDim2.fromScale(1, 0.28), 90 },
	{ UDim2.fromScale(0, 0.72), UDim2.fromScale(1, 0.28), 270 },
} do
	local edge = make("Frame", {
		Position = spec[1],
		Size = spec[2],
		BackgroundColor3 = Color3.fromRGB(140, 0, 0),
		BorderSizePixel = 0,
	}, vignette)
	make("UIGradient", { Rotation = spec[3], Transparency = NumberSequence.new(0, 1) }, edge)
end

-- Xu (trên phải, cùng hàng với thanh công cụ Roblox) -----------------------------

local coinPill = card(gui, {
	Name = "Coins",
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -16, 0, 12),
})
padding(coinPill, 8, 14)
list(coinPill, Enum.FillDirection.Horizontal, 8)
local coinIcon = make("Frame", {
	LayoutOrder = 1,
	Size = UDim2.fromOffset(20, 20),
	BackgroundColor3 = C.Lamp,
}, coinPill)
corner(coinIcon, UDim.new(0.5, 0))
make("UIStroke", { Color = Color3.fromRGB(150, 110, 50), Thickness = 2 }, coinIcon)
local coinValue = text(coinPill, {
	LayoutOrder = 2,
	FontFace = F.BodyBold,
	TextSize = 20,
	TextColor3 = C.Text,
	Text = "0",
})

local shownCoins = player:GetAttribute("Coins") or 0
coinValue.Text = tostring(shownCoins)

local function floatGain(amount)
	local gain = text(gui, {
		AnchorPoint = Vector2.new(1, 0),
		Position = UDim2.new(1, -20, 0, 62),
		FontFace = F.BodyBold,
		TextSize = 20,
		TextColor3 = C.Lamp,
		Text = "+" .. amount,
	})
	local info = TweenInfo.new(1.1, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
	local goal = { TextTransparency = 1 }
	if not reducedMotion() then
		goal.Position = UDim2.new(1, -20, 0, 92)
	end
	local tween = TweenService:Create(gain, info, goal)
	tween:Play()
	tween.Completed:Once(function()
		gain:Destroy()
	end)
end

player:GetAttributeChangedSignal("Coins"):Connect(function()
	local value = player:GetAttribute("Coins") or 0
	if value > shownCoins then
		floatGain(value - shownCoins)
	end
	shownCoins = value
	coinValue.Text = tostring(value)
end)

-- Thẻ phòng + chỉ báo con mắt (trên giữa) ---------------------------------------

local topStack = make("Frame", {
	Name = "TopStack",
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 12),
	AutomaticSize = Enum.AutomaticSize.XY,
	Size = UDim2.fromOffset(0, 0),
	BackgroundTransparency = 1,
	Visible = false,
}, gui)
list(topStack, Enum.FillDirection.Vertical, 8, Enum.HorizontalAlignment.Center)

local roomCard = card(topStack, { LayoutOrder = 1 })
padding(roomCard, 8, 16)
list(roomCard, Enum.FillDirection.Vertical, 2, Enum.HorizontalAlignment.Center)
local roomLabel = text(roomCard, {
	LayoutOrder = 1,
	FontFace = F.Label,
	TextSize = 18,
	TextColor3 = C.Lamp,
})
local objectiveLabel = text(roomCard, {
	LayoutOrder = 2,
	TextSize = 15,
	TextColor3 = C.Text,
	TextWrapped = true,
})
make("UISizeConstraint", { MaxSize = Vector2.new(440, math.huge) }, objectiveLabel)

local stealth, stealthStroke = card(topStack, { LayoutOrder = 2 })
stealth:FindFirstChildOfClass("UICorner").CornerRadius = UDim.new(0.5, 0)
padding(stealth, 6, 14)
list(stealth, Enum.FillDirection.Horizontal, 10)
-- Con mắt vẽ bằng khung: mở = hình bầu dục có con ngươi, nhắm = một vạch.
local eyeBox = make("Frame", {
	LayoutOrder = 1,
	Size = UDim2.fromOffset(24, 14),
	BackgroundTransparency = 1,
}, stealth)
local eyeLid = make("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.new(1, 0, 0, 2),
	BackgroundColor3 = C.Safe,
	BackgroundTransparency = 0,
}, eyeBox)
corner(eyeLid, UDim.new(0.5, 0))
local eyeStroke = make("UIStroke", { Color = C.Safe, Thickness = 2, Enabled = false }, eyeLid)
local pupil = make("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromOffset(6, 6),
	BackgroundColor3 = C.Danger,
	Visible = false,
}, eyeBox)
corner(pupil, UDim.new(0.5, 0))
local stealthLabel = text(stealth, {
	LayoutOrder = 2,
	FontFace = F.Label,
	TextSize = 16,
})

local function setExposed(exposed)
	if exposed then
		eyeLid.Size = UDim2.fromScale(1, 1)
		eyeLid.BackgroundTransparency = 1
		eyeStroke.Enabled = true
		eyeStroke.Color = C.Danger
		pupil.Visible = true
		stealthLabel.Text = "BÓNG CỦA BẠN ĐANG IN TRÊN MẶT NƯỚC"
		stealthLabel.TextColor3 = C.Danger
		stealthStroke.Color = C.Danger
		stealth.BackgroundColor3 = Color3.fromRGB(36, 8, 6)
	else
		eyeLid.Size = UDim2.new(1, 0, 0, 2)
		eyeLid.BackgroundTransparency = 0
		eyeStroke.Enabled = false
		pupil.Visible = false
		stealthLabel.Text = "Ẩn trong bóng tối"
		stealthLabel.TextColor3 = C.Safe
		stealthStroke.Color = C.Brass
		stealthStroke.Transparency = Theme.StrokeTransparency
		stealth.BackgroundColor3 = C.Ink
	end
end
setExposed(false)

-- Đồng đội (bên trái) ---------------------------------------------------------

local party = make("Frame", {
	Name = "Party",
	AnchorPoint = Vector2.new(0, 0.5),
	Position = UDim2.new(0, 16, 0.42, 0),
	AutomaticSize = Enum.AutomaticSize.XY,
	Size = UDim2.fromOffset(0, 0),
	BackgroundTransparency = 1,
	Visible = false,
}, gui)
list(party, Enum.FillDirection.Vertical, 6)
text(party, {
	LayoutOrder = 0,
	FontFace = F.Label,
	TextSize = Theme.TextSize.Caption,
	TextColor3 = C.TextMuted,
	Text = "ĐỒNG ĐỘI",
})
local partyRows = {}

local function partyRow(other)
	local row = partyRows[other]
	if row then
		return row
	end
	local frame = card(party, {})
	padding(frame, 5, 10)
	list(frame, Enum.FillDirection.Horizontal, 8)
	local dot = make("Frame", { LayoutOrder = 1, Size = UDim2.fromOffset(10, 10), BackgroundColor3 = C.Safe }, frame)
	corner(dot, UDim.new(0.5, 0))
	local name = text(frame, {
		LayoutOrder = 2,
		TextSize = 15,
		Text = other.DisplayName,
		TextTruncate = Enum.TextTruncate.AtEnd,
	})
	make("UISizeConstraint", { MaxSize = Vector2.new(150, 40) }, name)
	local status = text(frame, { LayoutOrder = 3, FontFace = F.BodyBold, TextSize = 15 })
	row = { Frame = frame, Dot = dot, Status = status }
	partyRows[other] = row
	return row
end

-- Thẻ khi bị tóm (giữa màn hình) ------------------------------------------------

local downedCard, downedStroke = card(gui, {
	Name = "Downed",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.36),
	Visible = false,
})
downedStroke.Color = C.Danger
downedStroke.Transparency = 0.2
padding(downedCard, 16, 22)
list(downedCard, Enum.FillDirection.Vertical, 10, Enum.HorizontalAlignment.Center)
text(downedCard, {
	LayoutOrder = 1,
	FontFace = F.Display,
	TextSize = Theme.TextSize.Display,
	TextColor3 = C.Danger,
	Text = "NÓ ĐÃ KÉO BẠN XUỐNG",
})
text(downedCard, {
	LayoutOrder = 2,
	TextColor3 = C.Text,
	Text = "Chờ đồng đội đứng cạnh và giữ E để kéo bạn lên.",
})
local barTrack = make("Frame", {
	LayoutOrder = 3,
	Size = UDim2.fromOffset(320, 8),
	BackgroundColor3 = C.InkRaised,
}, downedCard)
corner(barTrack, UDim.new(0.5, 0))
local barFill = make("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.Danger }, barTrack)
corner(barFill, UDim.new(0.5, 0))
local downedTime = text(downedCard, {
	LayoutOrder = 4,
	FontFace = F.BodyBold,
	TextColor3 = C.TextMuted,
	TextSize = 15,
})

-- Thông báo (dưới giữa, phía trên thanh dụng cụ) ---------------------------------

local toasts = make("Frame", {
	Name = "Toasts",
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -104),
	Size = UDim2.fromOffset(520, 240),
	BackgroundTransparency = 1,
}, gui)
make("UISizeConstraint", { MaxSize = Vector2.new(520, 240) }, toasts)
list(toasts, Enum.FillDirection.Vertical, 6, Enum.HorizontalAlignment.Center, Enum.VerticalAlignment.Bottom)

local MAX_TOASTS = 4
local toastCount = 0

Remotes.Notify.OnClientEvent:Connect(function(message, kind)
	toastCount += 1
	local accent = Theme.ToastAccent[kind] or Theme.ToastAccent.info
	local toast = make("Frame", {
		LayoutOrder = toastCount,
		AutomaticSize = Enum.AutomaticSize.Y,
		Size = UDim2.new(1, 0, 0, 0),
		BackgroundColor3 = C.Ink,
		BackgroundTransparency = 0.12,
	}, toasts)
	corner(toast)
	local bar = make("Frame", {
		Size = UDim2.new(0, 4, 1, -16),
		Position = UDim2.fromOffset(8, 8),
		BackgroundColor3 = accent,
	}, toast)
	corner(bar, UDim.new(0.5, 0))
	local label = make("TextLabel", {
		AutomaticSize = Enum.AutomaticSize.Y,
		Size = UDim2.new(1, -24, 0, 0),
		Position = UDim2.fromOffset(20, 0),
		BackgroundTransparency = 1,
		FontFace = F.Body,
		TextSize = 16,
		TextColor3 = C.Text,
		TextWrapped = true,
		TextXAlignment = Enum.TextXAlignment.Left,
		Text = message,
	}, toast)
	padding(label, 9, 0)

	local frames = {}
	for _, child in toasts:GetChildren() do
		if child:IsA("Frame") then
			table.insert(frames, child)
		end
	end
	table.sort(frames, function(a, b)
		return a.LayoutOrder < b.LayoutOrder
	end)
	for i = 1, #frames - MAX_TOASTS do
		frames[i]:Destroy()
	end

	task.delay(kind == "danger" and 6 or 4.5, function()
		if not toast.Parent then
			return
		end
		local info = TweenInfo.new(0.35)
		TweenService:Create(toast, info, { BackgroundTransparency = 1 }):Play()
		TweenService:Create(bar, info, { BackgroundTransparency = 1 }):Play()
		local fade = TweenService:Create(label, info, { TextTransparency = 1 })
		fade:Play()
		fade.Completed:Wait()
		toast:Destroy()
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
	corner(eye, UDim.new(0.5, 0))
	local eyePupil = make("Frame", {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
		Size = UDim2.fromScale(0.35, 0.35),
		BackgroundColor3 = Color3.new(0, 0, 0),
		ZIndex = 52,
	}, eye)
	corner(eyePupil, UDim.new(0.5, 0))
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
	if not humanoid or reducedMotion() then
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

local blobFolder = make("Folder", { Name = "ShadowBlobs" }, workspace)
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
	if partyRows[other] then
		partyRows[other].Frame:Destroy()
		partyRows[other] = nil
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

-- Cập nhật -----------------------------------------------------------------------

local function updateParty(roundId)
	local any = false
	for _, other in Players:GetPlayers() do
		local sameRound = roundId ~= nil and other ~= player and other:GetAttribute("RoundId") == roundId
		if sameRound then
			any = true
			local row = partyRow(other)
			local downedUntil = other:GetAttribute("DownedUntil")
			if downedUntil then
				local remaining = math.max(0, math.ceil(downedUntil - workspace:GetServerTimeNow()))
				row.Dot.BackgroundColor3 = C.Danger
				row.Status.Text = remaining .. "s"
				row.Status.TextColor3 = C.Danger
				row.Status.Visible = true
			else
				row.Dot.BackgroundColor3 = other:GetAttribute("Exposed") and C.Warning or C.Safe
				row.Status.Visible = false
			end
		elseif partyRows[other] then
			partyRows[other].Frame:Destroy()
			partyRows[other] = nil
		end
	end
	party.Visible = any
end

RunService.RenderStepped:Connect(function()
	local now = os.clock()
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")
	local roundId = player:GetAttribute("RoundId")
	local inRound = roundId ~= nil
	local exposed = player:GetAttribute("Exposed") == true
	local downedUntil = player:GetAttribute("DownedUntil")

	-- Viền đỏ theo khoảng cách tới quái gần nhất.
	local nearest = math.huge
	if root then
		for _, body in CollectionService:GetTagged("Monster") do
			local distance = (body.Position - root.Position).Magnitude
			if distance < nearest then
				nearest = distance
			end
		end
	end
	local danger = math.clamp((32 - nearest) / 24, 0, 1)
	if exposed then
		danger = math.max(danger, 0.3)
	end
	local pulse = reducedMotion() and 1 or 0.8 + 0.2 * math.sin(now * (5 + danger * 7))
	vignette.GroupTransparency = 1 - danger * pulse * 0.9

	-- Thẻ phòng và con mắt.
	topStack.Visible = inRound and downedUntil == nil
	if topStack.Visible then
		local room = player:GetAttribute("Room")
		local roomName = player:GetAttribute("RoomName")
		roomLabel.Text = room and string.format("Phòng %d/%d · %s", room, player:GetAttribute("RoomCount") or 4, roomName or "")
			or "Đang vào tàu"
		objectiveLabel.Text = player:GetAttribute("Objective") or ""
		objectiveLabel.Visible = objectiveLabel.Text ~= ""
		setExposed(exposed)
		if exposed and not reducedMotion() then
			stealthStroke.Transparency = 0.5 - 0.5 * math.abs(math.sin(now * 6))
		end
	end

	-- Thẻ bị tóm.
	if downedUntil then
		local remaining = math.max(0, downedUntil - workspace:GetServerTimeNow())
		downedCard.Visible = true
		barFill.Size = UDim2.fromScale(math.clamp(remaining / Config.Downed.Duration, 0, 1), 1)
		downedTime.Text = string.format("Còn %d giây", math.ceil(remaining))
	else
		downedCard.Visible = false
	end

	updateParty(roundId)

	-- Vệt bóng trên mặt nước.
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
