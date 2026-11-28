-- "Kẻ Nhìn Lên": bơi sát dưới mặt nước, lao tới bóng người chơi.
-- Trạng thái: Lurk (lảng vảng) -> Hunt (săn) -> Search (tìm kiếm) -> Lurk. Bóng đèn magie làm choáng.

local CollectionService = game:GetService("CollectionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local MapBuilder = require(script.Parent.MapBuilder)
local ShadowSensor = require(script.Parent.ShadowSensor)

local EYE_COLORS = {
	Lurk = Color3.fromRGB(214, 224, 190),
	Search = Color3.fromRGB(255, 176, 70),
	Hunt = Color3.fromRGB(255, 56, 36),
	Stunned = Color3.fromRGB(70, 70, 80),
}

-- Vị trí 8 con mắt trên lưng (đầu quay về phía -Z).
local EYE_LAYOUT = {
	Vector3.new(-1.3, 0.75, -3.6),
	Vector3.new(0, 0.8, -4.1),
	Vector3.new(1.3, 0.75, -3.6),
	Vector3.new(-1.7, 0.7, -2.0),
	Vector3.new(1.7, 0.7, -2.0),
	Vector3.new(-0.7, 0.75, -1.2),
	Vector3.new(0.7, 0.75, -1.2),
	Vector3.new(0, 0.7, 0.4),
}

local Monster = {}
Monster.__index = Monster

local function flat(v)
	return Vector3.new(v.X, 0, v.Z)
end

local function lerpAngle(a, b, t)
	local diff = (b - a + math.pi) % (2 * math.pi) - math.pi
	return a + diff * t
end

local function randomPoint(water, rng)
	local half = water.Size / 2
	local local_ = Vector3.new(rng:NextNumber(-half.X + 3, half.X - 3), 0, rng:NextNumber(-half.Z + 3, half.Z - 3))
	return flat(water.CFrame:PointToWorldSpace(local_))
end

local function clampToWater(water, point)
	local half = water.Size / 2
	local rel = water.CFrame:PointToObjectSpace(Vector3.new(point.X, water.Position.Y, point.Z))
	rel = Vector3.new(math.clamp(rel.X, -half.X + 2, half.X - 2), 0, math.clamp(rel.Z, -half.Z + 2, half.Z - 2))
	return flat(water.CFrame:PointToWorldSpace(rel))
end

local function inert(model, props)
	props.CanCollide = false
	props.CanQuery = false
	props.CanTouch = false
	props.CastShadow = false
	return MapBuilder.part(model, props)
end

local function buildModel(parent)
	local model = Instance.new("Model")
	model.Name = "Watcher"
	local skin = Color3.fromRGB(20, 24, 22)

	local body = inert(model, {
		Name = "Body",
		Size = Vector3.new(5, 1.4, 10),
		CFrame = CFrame.new(),
		Material = Enum.Material.Slate,
		Color = skin,
	})
	for _, side in { -1, 1 } do
		inert(model, {
			Name = "Fin",
			Size = Vector3.new(4.5, 0.35, 6),
			CFrame = CFrame.new(side * 4.2, -0.2, -0.5) * CFrame.Angles(0, 0, side * math.rad(12)),
			Material = Enum.Material.Slate,
			Color = skin,
		})
		inert(model, {
			Name = "Arm",
			Size = Vector3.new(0.5, 0.5, 5),
			CFrame = CFrame.new(side * 2.2, -0.3, -6.5) * CFrame.Angles(0, side * math.rad(-15), 0),
			Material = Enum.Material.Slate,
			Color = skin,
		})
	end
	for i = 1, 3 do
		local scale = 1 - i * 0.22
		inert(model, {
			Name = "Tail",
			Size = Vector3.new(3 * scale, 0.9 * scale, 3.2),
			CFrame = CFrame.new(0, -0.1, 5 + (i - 0.5) * 3),
			Material = Enum.Material.Slate,
			Color = skin,
		})
	end

	local eyes = {}
	for _, offset in EYE_LAYOUT do
		table.insert(
			eyes,
			inert(model, {
				Name = "Eye",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(0.7, 0.7, 0.7),
				CFrame = CFrame.new(offset),
				Material = Enum.Material.Neon,
				Color = EYE_COLORS.Lurk,
			})
		)
	end

	model.PrimaryPart = body
	CollectionService:AddTag(body, "Monster")
	model.Parent = parent
	return model, eyes
end

function Monster.new(ctx, round, huntSpeed)
	local self = setmetatable({}, Monster)
	self.Ctx = ctx
	self.Round = round
	self.HuntSpeed = huntSpeed
	self.Rng = ctx.Rng
	self.Model, self.Eyes = buildModel(ctx.Model)
	self.Pos = randomPoint(ctx.Water, self.Rng)
	self.Heading = self.Rng:NextNumber(0, 2 * math.pi)
	self.State = "Lurk"
	self.EyeState = nil
	self.Target = nil
	self.Waypoint = nil
	self.LastSeen = 0
	self.SearchUntil = 0
	self.StunnedUntil = 0
	self.CooldownUntil = 0
	self.RiseUntil = 0
	self:render(os.clock())
	return self
end

function Monster:getPosition()
	return Vector3.new(self.Pos.X, ShadowSensor.waterTop(self.Ctx.Water) - 1.5, self.Pos.Z)
end

function Monster:stun(now)
	self.StunnedUntil = now + Config.Monster.StunTime
	self.State = "Lurk"
	self.Target = nil
	self.Waypoint = nil
end

function Monster:onGrab(now)
	self.CooldownUntil = now + Config.Monster.GrabCooldown
	self.RiseUntil = now + 0.7
	self.State = "Lurk"
	self.Target = nil
	self.Waypoint = nil
end

function Monster:render(now)
	local top = ShadowSensor.waterTop(self.Ctx.Water)
	local depth
	if now < self.RiseUntil then
		depth = -0.8 -- trồi hẳn lên khi tóm người
	elseif self.State == "Hunt" then
		depth = 1.3
	else
		depth = 2.1
	end
	local y = top - depth + math.sin(now * 1.7 + self.Heading) * 0.12
	self.Model:PivotTo(CFrame.new(self.Pos.X, y, self.Pos.Z) * CFrame.Angles(0, self.Heading, 0))

	local eyeState = now < self.StunnedUntil and "Stunned" or self.State
	if eyeState ~= self.EyeState then
		self.EyeState = eyeState
		for _, eye in self.Eyes do
			eye.Color = EYE_COLORS[eyeState]
		end
	end
end

-- exposures: { {Point, Player?, Decoy?} }, swimmers: { {Player, Position} }
function Monster:update(dt, now, exposures, swimmers)
	local cfg = Config.Monster
	local water = self.Ctx.Water

	if now < self.StunnedUntil or now < self.RiseUntil then
		self:render(now)
		return
	end

	-- Chọn bóng gần nhất.
	local best, bestDistance = nil, math.huge
	if now >= self.CooldownUntil then
		for _, exposure in exposures do
			local distance = (flat(exposure.Point) - self.Pos).Magnitude
			if distance < bestDistance then
				best, bestDistance = exposure, distance
			end
		end
	end

	if best then
		self.State = "Hunt"
		self.Target = flat(best.Point)
		self.LastSeen = now
	elseif self.State == "Hunt" then
		local reached = self.Target == nil or (self.Target - self.Pos).Magnitude < 1.5
		if reached or now - self.LastSeen > cfg.ForgetTime then
			self.State = "Search"
			self.SearchUntil = now + cfg.SearchTime
		end
	elseif self.State == "Search" and now >= self.SearchUntil then
		self.State = "Lurk"
		self.Waypoint = nil
	end

	local goal, speed = nil, cfg.LurkSpeed
	if self.State == "Hunt" then
		goal = self.Target
		speed = (best and bestDistance < cfg.LungeRange) and cfg.LungeSpeed or self.HuntSpeed
	elseif self.State == "Lurk" then
		if not self.Waypoint or (self.Waypoint - self.Pos).Magnitude < 2 then
			self.Waypoint = randomPoint(water, self.Rng)
		end
		goal = self.Waypoint
	end

	if goal then
		local delta = goal - self.Pos
		local distance = delta.Magnitude
		if distance > 0.05 then
			local step = math.min(distance, speed * dt)
			self.Pos = clampToWater(water, self.Pos + delta.Unit * step)
			local targetHeading = math.atan2(-delta.X, -delta.Z)
			self.Heading = lerpAngle(self.Heading, targetHeading, math.min(1, dt * 6))
		end
	else
		self.Heading += dt * 1.5 -- xoay vòng khi tìm kiếm
	end

	-- Tóm.
	if now >= self.CooldownUntil then
		if best and bestDistance <= cfg.GrabRange then
			if best.Player then
				local character = best.Player.Character
				local root = character and character:FindFirstChild("HumanoidRootPart")
				if root and (root.Position - self:getPosition()).Magnitude <= cfg.GrabReach then
					self.Round:downPlayer(best.Player, self)
				end
			elseif best.Decoy then
				self.Round:destroyDecoy(best.Decoy)
				self.State = "Search"
				self.SearchUntil = now + cfg.SearchTime
			end
		end
		for _, swimmer in swimmers do
			if now < self.CooldownUntil then
				break
			end
			if (flat(swimmer.Position) - self.Pos).Magnitude <= cfg.TouchRange then
				self.Round:downPlayer(swimmer.Player, self)
			end
		end
	end

	self:render(now)
end

return Monster
