-- Luật cốt lõi của game: quái chỉ thấy bóng in trên mặt nước.
-- Một vật bị lộ khi:
--   1. Nó nằm trong hình nón sáng của một đèn đang bật, không bị vật gì che.
--   2. Tia sáng đi tiếp qua vật đó chạm mặt nước (không chạm thùng, sàn), HOẶC vật đó đang ở dưới nước.
-- Kết quả là điểm bóng trên mặt nước, nơi quái sẽ lao tới.

local ShadowSensor = {}

local rayParams = RaycastParams.new()
rayParams.FilterType = Enum.RaycastFilterType.Exclude

function ShadowSensor.waterTop(water)
	return water.Position.Y + water.Size.Y / 2
end

function ShadowSensor.inWater(water, position)
	local rel = water.CFrame:PointToObjectSpace(position)
	local half = water.Size / 2
	return math.abs(rel.X) <= half.X and math.abs(rel.Z) <= half.Z and rel.Y <= half.Y + 0.5 and rel.Y >= -half.Y - 1
end

local function castFrom(lamp, position, water)
	if not lamp.On then
		return nil
	end
	local origin = lamp.Bulb.Position
	local toTarget = position - origin
	local distance = toTarget.Magnitude
	if distance < 0.5 or distance > lamp.Range then
		return nil
	end
	local beamDirection = -lamp.Bulb.CFrame.UpVector
	if toTarget.Unit:Dot(beamDirection) < math.cos(lamp.HalfAngle) then
		return nil
	end

	-- Có vật che giữa đèn và người chơi không? Bản thân mặt nước thì không tính là che.
	local blocker = workspace:Raycast(origin, toTarget, rayParams)
	if blocker and blocker.Instance ~= water then
		return nil
	end

	-- Đang ở dưới nước trong vùng sáng: bóng hiện ngay trên đầu.
	if ShadowSensor.inWater(water, position) then
		return Vector3.new(position.X, ShadowSensor.waterTop(water), position.Z)
	end

	-- Tia sáng đi tiếp sau lưng người chơi: chạm nước thì lộ, chạm thùng/sàn thì an toàn.
	local hit = workspace:Raycast(position, toTarget.Unit * 60, rayParams)
	if hit and hit.Instance == water then
		return hit.Position
	end
	return nil
end

-- ignore: danh sách Instance mà tia sáng xuyên qua (nhân vật, mồi nhử).
function ShadowSensor.find(lamps, position, water, ignore)
	rayParams.FilterDescendantsInstances = ignore
	for _, lamp in lamps do
		local point = castFrom(lamp, position, water)
		if point then
			return point
		end
	end
	return nil
end

return ShadowSensor
