-- Phòng 1: Khoang hàng. Thùng hàng giữa nước, đèn cố định, chồng thùng cao che sáng.
-- Dạy luật cơ bản: đứng trên thùng thì an toàn, nhảy qua khe nước dưới đèn thì lộ.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local MapBuilder = require(script.Parent.Parent.MapBuilder)

local CargoHold = {}
CargoHold.Name = "CargoHold"
CargoHold.DisplayName = "Khoang hàng"
CargoHold.Objective = "Nhảy qua các thùng hàng. Tránh khe nước dưới đèn."

local CRATE_COLORS = {
	Color3.fromRGB(104, 76, 48),
	Color3.fromRGB(88, 66, 44),
	Color3.fromRGB(120, 92, 58),
	Color3.fromRGB(70, 74, 60),
}

function CargoHold.build(ctx)
	local R = Config.Room
	local rng = ctx.Rng
	local cols, rows = 5, 8

	local grid = MapBuilder.pathGrid(rng, cols, rows, 0.3)
	local crates = MapBuilder.layoutGrid(ctx, grid, cols, rows, {
		Size = Vector2.new(5, 5),
		Jitter = 0.6,
		Material = Enum.Material.WoodPlanks,
		Colors = CRATE_COLORS,
	})

	-- Chồng thùng cao trên các ô phụ: chắn đèn, tạo vùng tối phía sau.
	local extras = {}
	for _, crate in crates do
		if crate.Kind == "extra" then
			table.insert(extras, crate)
		end
	end
	for _ = 1, math.min(3, #extras) do
		local crate = table.remove(extras, rng:NextInteger(1, #extras))
		MapBuilder.part(ctx.Model, {
			Name = "CrateStack",
			Size = Vector3.new(4.6, 7, 4.6),
			Position = ctx.at(crate.X, R.DeckTop + 3.5, crate.Z),
			Material = Enum.Material.WoodPlanks,
			Color = CRATE_COLORS[rng:NextInteger(1, #CRATE_COLORS)],
		})
	end

	local lampCount = 5
	for i = 1, lampCount do
		local z = MapBuilder.rowZ(lampCount, i) + rng:NextNumber(-3, 3)
		MapBuilder.lamp(ctx, ctx.at(rng:NextNumber(-12, 12), R.LampHeight, z))
	end

	MapBuilder.driftwoodPile(ctx, ctx.at(-15, R.DeckTop, 5))
	MapBuilder.roomSign(
		ctx,
		"NÓ CHỈ NHÌN LÊN",
		"Đứng dưới đèn mà bóng rơi xuống nước là nó thấy bạn. Đứng trên thùng thì an toàn."
	)

	return {}
end

return CargoHold
