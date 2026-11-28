-- Phòng 3: Phòng cầu dao. Cả phòng sáng. Đèn chia 2 nhóm (đỏ, xanh), mỗi nhóm có cầu dao tắt 8 giây.
-- Có cầu dao ở bến đầu và ở đảo giữa phòng. Chơi nhóm: một người giữ cầu dao, người khác chạy.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local MapBuilder = require(script.Parent.Parent.MapBuilder)

local BreakerRoom = {}
BreakerRoom.Name = "BreakerRoom"
BreakerRoom.DisplayName = "Phòng cầu dao"
BreakerRoom.Objective = "Giữ E ở cầu dao để tắt một nhóm đèn trong 8 giây."

local FLICKER_TIME = 1.5

local function makeLever(ctx, position, group)
	MapBuilder.part(ctx.Model, {
		Name = "BreakerPost",
		Size = Vector3.new(1.4, 3, 1.4),
		Position = position + Vector3.new(0, 1.5, 0),
		Material = Enum.Material.Metal,
		Color = group.PanelColor,
	})
	local pivot = position + Vector3.new(0, 3.2, 0)
	local handle = MapBuilder.part(ctx.Model, {
		Name = "BreakerHandle",
		Size = Vector3.new(0.3, 1.8, 0.3),
		Material = Enum.Material.Metal,
		Color = Color3.fromRGB(30, 30, 30),
		CanCollide = false,
	})
	local prompt = Instance.new("ProximityPrompt")
	prompt.ActionText = "Ngắt " .. group.Label
	prompt.ObjectText = "Cầu dao"
	prompt.HoldDuration = 1
	prompt.MaxActivationDistance = 8
	prompt.RequiresLineOfSight = false
	prompt.Parent = handle
	prompt.Triggered:Connect(function(player)
		if not ctx.Round:isAlive(player) then
			return
		end
		group.OffUntil = os.clock() + Config.Breaker.OffTime
		ctx.Round:notifyAll(
			string.format("%s ngắt %s trong %d giây!", player.DisplayName, group.Label, Config.Breaker.OffTime),
			"info"
		)
	end)
	table.insert(group.Handles, { Part = handle, Pivot = pivot })
end

function BreakerRoom.build(ctx)
	local R = Config.Room
	local rng = ctx.Rng
	local cols, rows = 3, 9
	local islandRow = 5

	local grid = MapBuilder.pathGrid(rng, cols, rows, 0.25)
	grid[islandRow] = {}
	MapBuilder.layoutGrid(ctx, grid, cols, rows, {
		Size = Vector2.new(8, 4),
		Jitter = 0.4,
		Material = Enum.Material.DiamondPlate,
		Colors = { Color3.fromRGB(78, 74, 68), Color3.fromRGB(66, 64, 60) },
	})
	local islandZ = MapBuilder.rowZ(rows, islandRow)
	MapBuilder.platform(ctx, 0, islandZ, Vector2.new(R.Width, 5), {
		Name = "Island",
		Material = Enum.Material.DiamondPlate,
		Color = MapBuilder.Colors.Deck,
	})

	local groups = {
		Red = {
			Label = "đèn đỏ",
			LampColor = Color3.fromRGB(255, 140, 120),
			PanelColor = Color3.fromRGB(170, 40, 36),
			Lamps = {},
			Handles = {},
			OffUntil = 0,
		},
		Blue = {
			Label = "đèn xanh",
			LampColor = Color3.fromRGB(150, 180, 255),
			PanelColor = Color3.fromRGB(40, 70, 170),
			Lamps = {},
			Handles = {},
			OffUntil = 0,
		},
	}

	-- 10 đèn phủ kín phòng, chia ngẫu nhiên 5 đỏ, 5 xanh.
	local names = { "Red", "Red", "Red", "Red", "Red", "Blue", "Blue", "Blue", "Blue", "Blue" }
	for i = #names, 2, -1 do
		local j = rng:NextInteger(1, i)
		names[i], names[j] = names[j], names[i]
	end
	local lampRows = 5
	local index = 0
	for row = 1, lampRows do
		for _, x in { -10, 10 } do
			index += 1
			local group = groups[names[index]]
			local lamp = MapBuilder.lamp(ctx, ctx.at(x, R.LampHeight, MapBuilder.rowZ(lampRows, row)), {
				Angle = 80,
				Color = group.LampColor,
			})
			table.insert(group.Lamps, lamp)
		end
	end

	makeLever(ctx, ctx.at(-16, R.DeckTop, 3), groups.Red)
	makeLever(ctx, ctx.at(-16, R.DeckTop, 7), groups.Blue)
	makeLever(ctx, ctx.at(-6, R.DeckTop, islandZ), groups.Red)
	makeLever(ctx, ctx.at(6, R.DeckTop, islandZ), groups.Blue)

	MapBuilder.roomSign(
		ctx,
		"CẢ PHÒNG ĐỀU SÁNG",
		"Giữ E ở cầu dao để tắt một nhóm đèn trong 8 giây. Đèn đỏ và đèn xanh có cầu dao riêng."
	)

	local room = {}
	function room.update(_dt, now)
		for _, group in groups do
			local off = now < group.OffUntil
			local flicker = off and group.OffUntil - now < FLICKER_TIME
			for _, lamp in group.Lamps do
				if off then
					if lamp.On then
						MapBuilder.setLamp(lamp, false)
					end
					-- Nháy báo hiệu sắp bật lại (đèn vẫn tính là tắt).
					if flicker then
						local blink = math.floor(now * 7) % 2 == 0
						lamp.Bulb.Material = blink and Enum.Material.Neon or Enum.Material.SmoothPlastic
						lamp.Bulb.Color = blink and lamp.OnColor or MapBuilder.Colors.LampOff
					end
				elseif not lamp.On then
					MapBuilder.setLamp(lamp, true)
				end
			end
			local angle = off and math.rad(-35) or math.rad(35)
			for _, handle in group.Handles do
				handle.Part.CFrame = CFrame.new(handle.Pivot) * CFrame.Angles(angle, 0, 0) * CFrame.new(0, 0.9, 0)
			end
		end
	end
	return room
end

return BreakerRoom
