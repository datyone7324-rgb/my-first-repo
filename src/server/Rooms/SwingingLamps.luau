-- Phòng 2: Hành lang đèn lắc. Đèn treo đung đưa sang hai bên, vùng sáng di chuyển liên tục.
-- Người chơi phải canh lúc luồng sáng đi qua rồi mới nhảy.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local MapBuilder = require(script.Parent.Parent.MapBuilder)

local SwingingLamps = {}
SwingingLamps.Name = "SwingingLamps"
SwingingLamps.DisplayName = "Hành lang đèn lắc"
SwingingLamps.Objective = "Chờ luồng sáng lắc qua rồi mới nhảy."

function SwingingLamps.build(ctx)
	local R = Config.Room
	local rng = ctx.Rng
	local cols, rows = 3, 10

	local grid = MapBuilder.pathGrid(rng, cols, rows, 0.35)
	MapBuilder.layoutGrid(ctx, grid, cols, rows, {
		Size = Vector2.new(9, 3.5),
		Jitter = 0.4,
		Material = Enum.Material.Wood,
		Colors = { Color3.fromRGB(96, 72, 50), Color3.fromRGB(80, 62, 46) },
	})

	local swings = {}
	local lampCount = 4
	for i = 1, lampCount do
		local pivot = ctx.at(0, R.Ceiling, MapBuilder.rowZ(lampCount, i))
		local lamp = MapBuilder.lamp(ctx, pivot - Vector3.new(0, 8, 0), { Angle = 60 })
		table.insert(swings, {
			Lamp = lamp,
			Pivot = pivot,
			Amplitude = math.rad(rng:NextNumber(38, 48)),
			Period = rng:NextNumber(3.5, 5.5),
			Phase = rng:NextNumber(0, 2 * math.pi),
		})
	end

	MapBuilder.driftwoodPile(ctx, ctx.at(-15, R.DeckTop, 5))
	MapBuilder.roomSign(ctx, "ĐÈN ĐANG ĐUNG ĐƯA", "Chờ luồng sáng đi qua rồi hãy nhảy.")

	local room = {}
	function room.update(_dt, now)
		for _, swing in swings do
			local theta = swing.Amplitude * math.sin(now * 2 * math.pi / swing.Period + swing.Phase)
			MapBuilder.setLampCFrame(
				swing.Lamp,
				CFrame.new(swing.Pivot) * CFrame.Angles(0, 0, theta) * CFrame.new(0, -swing.Lamp.ChainLength, 0)
			)
		end
	end
	return room
end

return SwingingLamps
