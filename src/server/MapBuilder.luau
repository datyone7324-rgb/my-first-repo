-- Hàm dựng map bằng code: vỏ phòng, nước, đèn, thùng hàng, biển báo.
-- Toạ độ trong một phòng: X từ -Width/2 tới Width/2, Z từ 0 (bến đầu) tới Length (bến cuối).

local CollectionService = game:GetService("CollectionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local MapBuilder = {}

local COLORS = {
	Hull = Color3.fromRGB(52, 42, 36),
	Wall = Color3.fromRGB(70, 56, 46),
	Rust = Color3.fromRGB(112, 62, 36),
	Deck = Color3.fromRGB(84, 80, 72),
	Water = Color3.fromRGB(22, 54, 50),
	Wood = Color3.fromRGB(104, 76, 48),
	LampOn = Color3.fromRGB(255, 214, 150),
	LampOff = Color3.fromRGB(40, 36, 30),
	Chain = Color3.fromRGB(30, 28, 26),
	SignBoard = Color3.fromRGB(28, 28, 26),
	SignText = Color3.fromRGB(236, 222, 190),
}
MapBuilder.Colors = COLORS

function MapBuilder.part(parent, props, className)
	local p = Instance.new(className or "Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	if props.Shape then
		p.Shape = props.Shape
	end
	for key, value in props do
		if key ~= "Shape" then
			p[key] = value
		end
	end
	p.Parent = parent
	return p
end

local part = MapBuilder.part

function MapBuilder.sign(parent, cframe, size, text, textColor)
	local board = part(parent, {
		Name = "Sign",
		Size = size,
		CFrame = cframe,
		Material = Enum.Material.SmoothPlastic,
		Color = COLORS.SignBoard,
		CanCollide = false,
	})
	local gui = Instance.new("SurfaceGui")
	gui.Face = Enum.NormalId.Front
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = 40
	gui.LightInfluence = 0 -- đọc được cả trong bóng tối
	gui.Parent = board

	local label = Instance.new("TextLabel")
	label.Size = UDim2.fromScale(1, 1)
	label.BackgroundTransparency = 1
	label.TextColor3 = textColor or COLORS.SignText
	label.TextScaled = true
	label.Font = Enum.Font.GothamBold
	label.Text = text
	label.Parent = gui

	local padding = Instance.new("UIPadding")
	padding.PaddingLeft = UDim.new(0, 16)
	padding.PaddingRight = UDim.new(0, 16)
	padding.PaddingTop = UDim.new(0, 8)
	padding.PaddingBottom = UDim.new(0, 8)
	padding.Parent = label
	return board
end

-- Biển báo phía trên cửa vào của phòng, quay vào trong phòng.
function MapBuilder.roomSign(ctx, text)
	local position = ctx.at(0, 24.5, 1.15)
	return MapBuilder.sign(ctx.Model, CFrame.lookAt(position, position + Vector3.zAxis), Vector3.new(26, 5, 0.2), text)
end

-- Vách ngăn cuối phòng, có một ô cửa.
function MapBuilder.bulkhead(parent, center, door)
	local R = Config.Room
	local width = R.Width + 4
	local height = R.Ceiling
	local leftWidth = (door.X - door.Width / 2) + width / 2
	local rightWidth = width / 2 - (door.X + door.Width / 2)
	local doorTop = door.Bottom + door.Height

	local function segment(name, sizeX, sizeY, offsetX, offsetY)
		if sizeX <= 0 or sizeY <= 0 then
			return
		end
		part(parent, {
			Name = name,
			Size = Vector3.new(sizeX, sizeY, 2),
			Position = center + Vector3.new(offsetX, offsetY, 0),
			Material = Enum.Material.CorrodedMetal,
			Color = COLORS.Wall,
		})
	end

	segment("BulkheadLeft", leftWidth, height, -width / 2 + leftWidth / 2, height / 2)
	segment("BulkheadRight", rightWidth, height, width / 2 - rightWidth / 2, height / 2)
	segment("BulkheadBelow", door.Width, door.Bottom, door.X, door.Bottom / 2)
	segment("BulkheadAbove", door.Width, height - doorTop, door.X, doorTop + (height - doorTop) / 2)
end

-- Dựng vỏ một phòng: sàn, tường, trần, hai bến, nước, thang leo, vách cuối.
function MapBuilder.room(parent, origin, index, options)
	local R = Config.Room
	local L, W, D = R.Length, R.Width, R.DockLength

	local model = Instance.new("Model")
	model.Name = string.format("Room%d_%s", index, options.Name)
	model.Parent = parent

	local function at(x, y, z)
		return origin + Vector3.new(x, y, z)
	end

	part(model, {
		Name = "HullFloor",
		Size = Vector3.new(W + 4, 1, L),
		Position = at(0, -0.5, L / 2),
		Material = Enum.Material.CorrodedMetal,
		Color = COLORS.Hull,
	})
	part(model, {
		Name = "Ceiling",
		Size = Vector3.new(W + 4, 2, L),
		Position = at(0, R.Ceiling + 1, L / 2),
		Material = Enum.Material.CorrodedMetal,
		Color = COLORS.Hull,
	})
	for _, side in { -1, 1 } do
		part(model, {
			Name = "Wall",
			Size = Vector3.new(2, R.Ceiling, L),
			Position = at(side * (W / 2 + 1), R.Ceiling / 2, L / 2),
			Material = Enum.Material.CorrodedMetal,
			Color = COLORS.Wall,
		})
		for z = 7.5, L, 15 do
			part(model, {
				Name = "Rib",
				Size = Vector3.new(1.2, R.Ceiling, 2),
				Position = at(side * (W / 2 - 0.6), R.Ceiling / 2, z),
				Material = Enum.Material.Metal,
				Color = COLORS.Rust,
			})
		end
	end

	local startDock = part(model, {
		Name = "StartDock",
		Size = Vector3.new(W, R.DeckTop, D),
		Position = at(0, R.DeckTop / 2, D / 2),
		Material = Enum.Material.DiamondPlate,
		Color = COLORS.Deck,
	})
	local endDock = part(model, {
		Name = "EndDock",
		Size = Vector3.new(W, R.DeckTop, D),
		Position = at(0, R.DeckTop / 2, L - D / 2),
		Material = Enum.Material.DiamondPlate,
		Color = COLORS.Deck,
	})

	local water = part(model, {
		Name = "Water",
		Size = Vector3.new(W, R.WaterSurface, L - 2 * D),
		Position = at(0, R.WaterSurface / 2, L / 2),
		Material = Enum.Material.Glass,
		Color = COLORS.Water,
		Transparency = 0.25,
		CanCollide = false,
		CanTouch = false,
		CastShadow = false,
	})
	CollectionService:AddTag(water, "Water")

	-- Thang leo cho người rơi xuống nước.
	for _, x in { -12, 0, 12 } do
		for _, z in { D + 1, L - D - 1 } do
			part(model, {
				Name = "Ladder",
				Size = Vector3.new(2, R.DeckTop, 2),
				Position = at(x, R.DeckTop / 2, z),
				Color = COLORS.Rust,
			}, "TrussPart")
		end
	end

	if options.BackWall then
		part(model, {
			Name = "BackWall",
			Size = Vector3.new(W + 4, R.Ceiling, 2),
			Position = at(0, R.Ceiling / 2, 0),
			Material = Enum.Material.CorrodedMetal,
			Color = COLORS.Wall,
		})
	end

	local door = options.Door or { X = 0, Bottom = R.DeckTop, Width = 10, Height = 12 }
	MapBuilder.bulkhead(model, at(0, 0, L), door)

	return {
		Model = model,
		Origin = origin,
		Water = water,
		StartDock = startDock,
		EndDock = endDock,
		Lamps = {},
		at = at,
	}
end

-- Đèn treo. Ánh sáng chiếu theo hướng -Y của bóng đèn, nên xoay bóng đèn là xoay luồng sáng.
function MapBuilder.lamp(ctx, position, options)
	options = options or {}
	local L = Config.Lamp
	local color = options.Color or COLORS.LampOn

	local bulb = part(ctx.Model, {
		Name = "Lamp",
		Size = Vector3.new(1.6, 0.8, 1.6),
		Position = position,
		Material = Enum.Material.Neon,
		Color = color,
		CanCollide = false,
		CanQuery = false,
		CanTouch = false,
		CastShadow = false,
	})
	local light = Instance.new("SpotLight")
	light.Face = Enum.NormalId.Bottom
	light.Angle = options.Angle or L.Angle
	light.Range = options.Range or L.Range
	light.Brightness = options.Brightness or L.Brightness
	light.Color = color
	light.Shadows = true
	light.Parent = bulb

	local shade = part(ctx.Model, {
		Name = "LampShade",
		Size = Vector3.new(2.6, 0.6, 2.6),
		Material = Enum.Material.Metal,
		Color = COLORS.Rust,
		CanCollide = false,
		CanQuery = false,
		CanTouch = false,
	})

	local hang = ctx.Origin.Y + Config.Room.Ceiling - position.Y
	local chainLength = math.max(hang - 1, 0.5)
	local chain = part(ctx.Model, {
		Name = "LampChain",
		Size = Vector3.new(0.25, chainLength, 0.25),
		Material = Enum.Material.Metal,
		Color = COLORS.Chain,
		CanCollide = false,
		CanQuery = false,
		CanTouch = false,
	})

	local lamp = {
		Bulb = bulb,
		Light = light,
		On = true,
		OnColor = color,
		Range = light.Range,
		HalfAngle = math.rad(light.Angle / 2),
		ChainLength = hang,
		Parts = {
			{ bulb, CFrame.identity },
			{ shade, CFrame.new(0, 0.7, 0) },
			{ chain, CFrame.new(0, 1 + chainLength / 2, 0) },
		},
	}
	MapBuilder.setLampCFrame(lamp, CFrame.new(position))
	table.insert(ctx.Lamps, lamp)
	return lamp
end

function MapBuilder.setLampCFrame(lamp, cframe)
	for _, entry in lamp.Parts do
		entry[1].CFrame = cframe * entry[2]
	end
end

function MapBuilder.setLamp(lamp, on)
	lamp.On = on
	lamp.Light.Enabled = on
	lamp.Bulb.Material = on and Enum.Material.Neon or Enum.Material.SmoothPlastic
	lamp.Bulb.Color = on and lamp.OnColor or COLORS.LampOff
end

-- Khối đứng từ đáy tàu lên tới mặt boong (mặt trên ở DeckTop).
function MapBuilder.platform(ctx, x, z, size, options)
	options = options or {}
	local top = options.Top or Config.Room.DeckTop
	return part(ctx.Model, {
		Name = options.Name or "Platform",
		Size = Vector3.new(size.X, top, size.Y),
		Position = ctx.at(x, top / 2, z),
		Material = options.Material or Enum.Material.WoodPlanks,
		Color = options.Color or COLORS.Wood,
	})
end

-- Lưới ngẫu nhiên. grid[row][col] = "path" (đường chắc chắn đi được) hoặc "extra" (nhánh phụ).
function MapBuilder.pathGrid(rng, cols, rows, extraChance)
	local grid = {}
	local col = rng:NextInteger(1, cols)
	for row = 1, rows do
		grid[row] = {}
		grid[row][col] = "path"
		if row < rows and rng:NextNumber() < 0.5 then
			local step = rng:NextNumber() < 0.5 and -1 or 1
			local nextCol = math.clamp(col + step, 1, cols)
			grid[row][nextCol] = "path"
			col = nextCol
		end
		for c = 1, cols do
			if not grid[row][c] and rng:NextNumber() < extraChance then
				grid[row][c] = "extra"
			end
		end
	end
	return grid
end

function MapBuilder.rowZ(rows, row)
	local R = Config.Room
	return R.DockLength + (R.Length - 2 * R.DockLength) * (row - 0.5) / rows
end

function MapBuilder.colX(cols, col)
	local W = Config.Room.Width
	return -W / 2 + W * (col - 0.5) / cols
end

-- Đặt khối theo lưới. size là Vector2 (rộng X, sâu Z).
function MapBuilder.layoutGrid(ctx, grid, cols, rows, options)
	local placed = {}
	local jitter = options.Jitter or 0
	for row = 1, rows do
		for col = 1, cols do
			local kind = grid[row] and grid[row][col]
			if kind then
				local x = MapBuilder.colX(cols, col) + ctx.Rng:NextNumber(-jitter, jitter)
				local z = MapBuilder.rowZ(rows, row) + ctx.Rng:NextNumber(-jitter, jitter)
				local color = COLORS.Wood
				if options.Colors then
					color = options.Colors[ctx.Rng:NextInteger(1, #options.Colors)]
				end
				local p = MapBuilder.platform(ctx, x, z, options.Size, {
					Material = options.Material,
					Color = color,
				})
				table.insert(placed, { Part = p, Row = row, Col = col, Kind = kind, X = x, Z = z })
			end
		end
	end
	return placed
end

-- Đống gỗ ở bến: giữ E để nhặt mảnh gỗ làm mồi nhử.
function MapBuilder.driftwoodPile(ctx, position)
	local base = part(ctx.Model, {
		Name = "DriftwoodPile",
		Size = Vector3.new(3, 0.6, 3),
		Position = position + Vector3.new(0, 0.3, 0),
		Material = Enum.Material.WoodPlanks,
		Color = COLORS.Wood,
	})
	for i = 1, 4 do
		part(ctx.Model, {
			Name = "Plank",
			Size = Vector3.new(0.5, 0.4, 3),
			CFrame = CFrame.new(position + Vector3.new(0, 0.6 + i * 0.3, 0)) * CFrame.Angles(0, ctx.Rng:NextNumber(0, math.pi), 0),
			Material = Enum.Material.WoodPlanks,
			Color = COLORS.Wood:Lerp(Color3.new(0, 0, 0), i * 0.08),
			CanCollide = false,
		})
	end
	local prompt = Instance.new("ProximityPrompt")
	prompt.ActionText = "Nhặt mảnh gỗ"
	prompt.ObjectText = "Đống gỗ trôi"
	prompt.HoldDuration = 0.3
	prompt.RequiresLineOfSight = false
	prompt.Parent = base
	prompt.Triggered:Connect(function(player)
		ctx.Round:giveDriftwood(player)
	end)
	return base
end

return MapBuilder
