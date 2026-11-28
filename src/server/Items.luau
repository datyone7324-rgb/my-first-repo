-- Tạo Tool cho dụng cụ. Tool lưu số lần dùng còn lại trong attribute "Count" (-1 = không giới hạn).

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local Items = {}

local LOOKS = {
	Driftwood = {
		Size = Vector3.new(0.6, 0.4, 2.6),
		Color = Color3.fromRGB(120, 90, 60),
		Material = Enum.Material.WoodPlanks,
	},
	Flash = {
		Size = Vector3.new(0.8, 0.8, 0.8),
		Color = Color3.fromRGB(240, 240, 220),
		Material = Enum.Material.Neon,
		Shape = Enum.PartType.Ball,
	},
	Rope = {
		Size = Vector3.new(1.2, 1.2, 0.5),
		Color = Color3.fromRGB(176, 140, 90),
		Material = Enum.Material.Fabric,
	},
}

function Items.refreshName(tool)
	local kind = tool:GetAttribute("Kind")
	local count = tool:GetAttribute("Count")
	local name = Config.Items[kind].DisplayName
	tool.Name = count == -1 and (name .. " (∞)") or string.format("%s (%d)", name, count)
end

function Items.find(player, kind)
	for _, container in { player.Character, player:FindFirstChildOfClass("Backpack") } do
		if container then
			for _, child in container:GetChildren() do
				if child:IsA("Tool") and child:GetAttribute("Kind") == kind then
					return child
				end
			end
		end
	end
	return nil
end

function Items.giveTool(player, kind, count, onActivated)
	local backpack = player:FindFirstChildOfClass("Backpack")
	if not backpack then
		return nil
	end
	local look = LOOKS[kind]

	local tool = Instance.new("Tool")
	tool.CanBeDropped = false
	tool.RequiresHandle = true
	tool:SetAttribute("Kind", kind)
	tool:SetAttribute("Count", count)

	local handle = Instance.new("Part")
	handle.Name = "Handle"
	if look.Shape then
		handle.Shape = look.Shape
	end
	handle.Size = look.Size
	handle.Color = look.Color
	handle.Material = look.Material
	handle.CanCollide = false
	handle.Massless = true
	handle.Parent = tool

	Items.refreshName(tool)

	local busy = false
	tool.Activated:Connect(function()
		if busy then
			return
		end
		busy = true
		onActivated(tool)
		task.delay(0.4, function()
			busy = false
		end)
	end)

	tool.Parent = backpack
	return tool
end

-- Trừ một lần dùng. Trả về false nếu đã hết.
function Items.consume(tool)
	local count = tool:GetAttribute("Count")
	if count == -1 then
		return true
	end
	if not count or count <= 0 then
		return false
	end
	count -= 1
	tool:SetAttribute("Count", count)
	if count == 0 then
		tool:Destroy()
	else
		Items.refreshName(tool)
	end
	return true
end

return Items
