-- Phòng 4: Buồng máy (màn kết của bản đầu).
-- Tìm và mở 2 van. Mỗi lần mở van, đèn báo động nháy đỏ 3 giây.
-- Mở đủ 2 van: cửa thoát mở, nước dâng, đèn báo động sáng liên tục. Chạy lên cầu thang để thoát.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local MapBuilder = require(script.Parent.Parent.MapBuilder)
local ShadowSensor = require(script.Parent.Parent.ShadowSensor)
local Theme = require(ReplicatedStorage.Shared.Theme)

local EngineRoom = {}
EngineRoom.Name = "EngineRoom"
EngineRoom.DisplayName = "Buồng máy"
EngineRoom.Objective = "Tìm và mở van xả nước (0/2)."
-- Cửa thoát nằm cao trên vách cuối, phía trên chiếu nghỉ của cầu thang.
EngineRoom.Door = { X = 6, Bottom = 20, Width = 6, Height = 7 }

local VALVE_SPOTS = { 2, 4, 5, 7 } -- các hàng có thể đặt van

function EngineRoom.build(ctx)
	local R = Config.Room
	local rng = ctx.Rng
	local L = R.Length
	local cols, rows = 3, 8

	local grid = MapBuilder.pathGrid(rng, cols, rows, 0.3)

	-- Chọn 2 vị trí van ngẫu nhiên, mỗi van ở mép trái hoặc phải.
	local spots = table.clone(VALVE_SPOTS)
	local valveSpots = {}
	for _ = 1, 2 do
		local row = table.remove(spots, rng:NextInteger(1, #spots))
		local side = rng:NextInteger(0, 1) == 0 and -1 or 1
		local col = side == -1 and 1 or cols
		grid[row][col] = grid[row][col] or "extra"
		table.insert(valveSpots, { Row = row, Side = side })
	end

	MapBuilder.layoutGrid(ctx, grid, cols, rows, {
		Size = Vector2.new(8, 4.5),
		Jitter = 0.4,
		Material = Enum.Material.DiamondPlate,
		Colors = { Color3.fromRGB(78, 74, 68), Color3.fromRGB(90, 70, 56) },
	})

	-- Đèn thường (mờ) và đèn báo động (tắt cho tới khi mở van).
	for i = 1, 4 do
		MapBuilder.lamp(ctx, ctx.at(rng:NextNumber(-10, 10), R.LampHeight, MapBuilder.rowZ(4, i)), { Brightness = 2 })
	end
	local alarmLamps = {}
	for _, z in { 22, 45, 68 } do
		for _, x in { -11, 11 } do
			local lamp = MapBuilder.lamp(ctx, ctx.at(x, R.LampHeight, z), {
				Angle = 85,
				Color = Color3.fromRGB(255, 50, 40),
			})
			MapBuilder.setLamp(lamp, false)
			table.insert(alarmLamps, lamp)
		end
	end

	-- Cầu thang lên cửa thoát, chiếu nghỉ, cửa sập và bục thoát phía sau vách.
	for i = 1, 5 do
		MapBuilder.part(ctx.Model, {
			Name = "Step",
			Size = Vector3.new(4, 2 * i, 6),
			Position = ctx.at(-14 + 4 * (i - 1), R.DeckTop + i, L - 4.5),
			Material = Enum.Material.DiamondPlate,
			Color = MapBuilder.Colors.Deck,
		})
	end
	MapBuilder.part(ctx.Model, {
		Name = "Landing",
		Size = Vector3.new(8, 10, 7.5),
		Position = ctx.at(8, R.DeckTop + 5, L - 4.75), -- chạm sát vách để không hở khe trước cửa
		Material = Enum.Material.DiamondPlate,
		Color = MapBuilder.Colors.Deck,
	})
	local hatch = MapBuilder.part(ctx.Model, {
		Name = "Hatch",
		Size = Vector3.new(6, 7, 2.4),
		Position = ctx.at(EngineRoom.Door.X, 23.5, L),
		Material = Enum.Material.DiamondPlate,
		Color = MapBuilder.Colors.Rust,
	})
	local exitSignPosition = ctx.at(EngineRoom.Door.X, 28.2, L - 1.15)
	MapBuilder.sign(
		ctx.Model,
		CFrame.lookAt(exitSignPosition, exitSignPosition - Vector3.zAxis),
		Vector3.new(8, 2.4, 0.2),
		{ Title = "LỐI THOÁT", Accent = Theme.Color.Success }
	)
	local exitDeck = MapBuilder.part(ctx.Model, {
		Name = "ExitDeck",
		Size = Vector3.new(10, 1, 10),
		Position = ctx.at(EngineRoom.Door.X, 19.5, L + 6),
		Material = Enum.Material.WoodPlanks,
		Color = MapBuilder.Colors.Wood,
	})
	local moonlight = Instance.new("PointLight")
	moonlight.Color = Color3.fromRGB(150, 180, 230)
	moonlight.Range = 18
	moonlight.Brightness = 1.5
	moonlight.Parent = exitDeck

	local exitTrigger = MapBuilder.part(ctx.Model, {
		Name = "ExitTrigger",
		Size = Vector3.new(8, 6, 4),
		Position = ctx.at(EngineRoom.Door.X, 23, L + 5),
		Transparency = 1,
		CanCollide = false,
		CanQuery = false,
	})
	exitTrigger.Touched:Connect(function(hit)
		local player = Players:GetPlayerFromCharacter(hit.Parent)
		if player then
			ctx.Round:escape(player)
		end
	end)

	local state = { Opened = 0, AlarmUntil = 0, Flooding = false }

	local function startFlood()
		state.Flooding = true
		hatch:Destroy()
		-- Nước tràn ra cả hai bến.
		local water = ctx.Water
		water.Size = Vector3.new(water.Size.X, water.Size.Y, L)
		water.Position = ctx.at(0, water.Size.Y / 2, L / 2)
		ctx.Objective = "Nước đang dâng! Chạy lên cầu thang cuối phòng."
		ctx.Round:notifyAll("Cửa thoát đã mở! Nước đang dâng, đèn báo động bật hết. Chạy lên cầu thang cuối phòng!", "warning")
	end

	for _, spot in valveSpots do
		local x = spot.Side * 16.5
		local z = MapBuilder.rowZ(rows, spot.Row)
		MapBuilder.platform(ctx, x, z, Vector2.new(7, 7), {
			Name = "ValveIsland",
			Material = Enum.Material.DiamondPlate,
			Color = MapBuilder.Colors.Deck,
		})
		MapBuilder.part(ctx.Model, {
			Name = "ValvePipe",
			Size = Vector3.new(0.8, 2.2, 0.8),
			Position = ctx.at(spot.Side * 18.6, R.DeckTop + 1.1, z),
			Material = Enum.Material.Metal,
			Color = MapBuilder.Colors.Rust,
		})
		local wheel = MapBuilder.part(ctx.Model, {
			Name = "Valve",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(0.5, 3.2, 3.2),
			Position = ctx.at(spot.Side * 18.6, R.DeckTop + 2.8, z),
			Material = Enum.Material.Metal,
			Color = Color3.fromRGB(180, 36, 30),
		})
		local prompt = Instance.new("ProximityPrompt")
		prompt.ActionText = "Mở van"
		prompt.ObjectText = "Van xả nước"
		prompt.HoldDuration = 3
		prompt.MaxActivationDistance = 8
		prompt.RequiresLineOfSight = false
		prompt.Parent = wheel
		prompt.Triggered:Connect(function(player)
			if not prompt.Enabled or not ctx.Round:isAlive(player) then
				return
			end
			prompt.Enabled = false
			wheel.Color = Color3.fromRGB(70, 150, 80)
			wheel.CFrame *= CFrame.Angles(math.rad(90), 0, 0)
			state.Opened += 1
			state.AlarmUntil = os.clock() + Config.Flood.AlarmTime
			if state.Opened >= 2 then
				startFlood()
			else
				ctx.Objective = string.format("Tìm và mở van xả nước (%d/2).", state.Opened)
				ctx.Round:notifyAll(string.format("%s mở van 1/2. Đèn báo động đang nháy!", player.DisplayName), "warning")
			end
		end)
	end

	MapBuilder.roomSign(ctx, "MỞ 2 VAN ĐỂ THOÁT", "Mỗi lần mở van, đèn báo động sẽ nháy đỏ.")

	local room = {}
	function room.update(dt, now)
		local alarmOn
		if state.Flooding then
			alarmOn = true
		elseif now < state.AlarmUntil then
			alarmOn = math.floor(now * 4) % 2 == 0
		else
			alarmOn = false
		end
		for _, lamp in alarmLamps do
			if lamp.On ~= alarmOn then
				MapBuilder.setLamp(lamp, alarmOn)
			end
		end

		if state.Flooding then
			local water = ctx.Water
			local top = ShadowSensor.waterTop(water) - ctx.Origin.Y
			if top < Config.Flood.MaxSurface then
				local newTop = math.min(top + Config.Flood.RiseSpeed * dt, Config.Flood.MaxSurface)
				water.Size = Vector3.new(water.Size.X, newTop, water.Size.Z)
				water.Position = ctx.at(0, newTop / 2, L / 2)
			end
		end
	end
	return room
end

return EngineRoom
