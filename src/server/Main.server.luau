-- Điểm khởi động phía server: ánh sáng, dữ liệu người chơi, sảnh chờ, vòng lặp các lượt chơi.

local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")

local Server = script.Parent
require(Server.Net) -- tạo RemoteEvent trước khi client cần tới
local Lobby = require(Server.Lobby)
local PlayerData = require(Server.PlayerData)
local Round = require(Server.Round)

-- Đêm tối trong lòng tàu: ánh sáng chủ yếu đến từ đèn treo.
Lighting.ClockTime = 0
Lighting.Brightness = 0.5
Lighting.Ambient = Color3.fromRGB(22, 24, 28)
Lighting.OutdoorAmbient = Color3.fromRGB(30, 34, 44)
Lighting.GlobalShadows = true
Lighting.FogColor = Color3.fromRGB(8, 12, 14)
Lighting.FogStart = 20
Lighting.FogEnd = 170

-- Place mẫu Baseplate có sẵn SpawnLocation ở gốc toạ độ. Tắt nó để mọi người xuất hiện ở sảnh.
for _, child in workspace:GetChildren() do
	if child:IsA("SpawnLocation") then
		child.Enabled = false
	end
end

local rounds = {}
local playerRound = {}

local function startRound(difficulty, players)
	local slot = 1
	while rounds[slot] do
		slot += 1
	end
	local round = Round.new(slot, difficulty, players, {
		OnPlayerReleased = function(player)
			playerRound[player] = nil
		end,
		OnFinished = function()
			rounds[slot] = nil
		end,
	})
	rounds[slot] = round
	for player in round.Players do
		playerRound[player] = round
	end
end

Lobby.init({
	IsBusy = function(player)
		return playerRound[player] ~= nil
	end,
	StartRound = startRound,
})

Players.PlayerAdded:Connect(PlayerData.load)
for _, player in Players:GetPlayers() do
	task.spawn(PlayerData.load, player)
end

Players.PlayerRemoving:Connect(function(player)
	local round = playerRound[player]
	if round then
		round:removePlayer(player)
	end
	playerRound[player] = nil
	PlayerData.release(player)
end)

RunService.Heartbeat:Connect(function(dt)
	for _, round in rounds do
		local ok, err = pcall(round.step, round, dt)
		if not ok then
			warn("[Round] " .. tostring(err))
		end
	end
end)
