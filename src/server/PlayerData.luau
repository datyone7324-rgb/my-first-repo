-- Lưu xu, số lần thắng và dụng cụ đã mua bằng DataStore.
-- Trong Studio cần bật Game Settings > Security > Enable Studio Access to API Services,
-- nếu không dữ liệu chỉ lưu tạm trong phiên chơi.

local DataStoreService = game:GetService("DataStoreService")
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local PlayerData = {}

local DEFAULTS = {
	Coins = 0,
	NormalWins = 0,
	FlashUses = 0,
	Ropes = 0,
}

local cache = {}
local passes = {}

local store
do
	local ok, result = pcall(function()
		return DataStoreService:GetDataStore(Config.DataStoreName)
	end)
	if ok then
		store = result
	else
		warn("[PlayerData] DataStore không khả dụng, dữ liệu chỉ lưu tạm: " .. tostring(result))
	end
end

local function storeKey(player)
	return "player_" .. player.UserId
end

local function publish(player, data)
	player:SetAttribute("Coins", data.Coins)
	player:SetAttribute("NormalWins", data.NormalWins)
end

function PlayerData.load(player)
	local data = table.clone(DEFAULTS)
	if store then
		local ok, saved = pcall(function()
			return store:GetAsync(storeKey(player))
		end)
		if ok and type(saved) == "table" then
			for key, value in saved do
				if DEFAULTS[key] ~= nil and type(value) == "number" then
					data[key] = value
				end
			end
		elseif not ok then
			warn("[PlayerData] Không đọc được dữ liệu của " .. player.Name .. ": " .. tostring(saved))
		end
	end

	local owned = {}
	for name, id in Config.GamePasses do
		if id ~= 0 then
			local ok, result = pcall(function()
				return MarketplaceService:UserOwnsGamePassAsync(player.UserId, id)
			end)
			owned[name] = ok and result == true
		end
	end

	if not player.Parent then
		return
	end
	cache[player] = data
	passes[player] = owned
	publish(player, data)
end

function PlayerData.get(player)
	return cache[player] or table.clone(DEFAULTS)
end

function PlayerData.increment(player, field, amount)
	local data = cache[player]
	if not data then
		return
	end
	data[field] = math.max(0, data[field] + amount)
	publish(player, data)
end

function PlayerData.addCoins(player, amount)
	PlayerData.increment(player, "Coins", amount)
end

function PlayerData.spend(player, amount)
	local data = cache[player]
	if not data or data.Coins < amount then
		return false
	end
	data.Coins -= amount
	publish(player, data)
	return true
end

function PlayerData.ownsPass(player, name)
	local owned = passes[player]
	return owned ~= nil and owned[name] == true
end

function PlayerData.save(player)
	local data = cache[player]
	if not store or not data then
		return
	end
	local ok, err = pcall(function()
		store:SetAsync(storeKey(player), data)
	end)
	if not ok then
		warn("[PlayerData] Không lưu được dữ liệu của " .. player.Name .. ": " .. tostring(err))
	end
end

function PlayerData.release(player)
	PlayerData.save(player)
	cache[player] = nil
	passes[player] = nil
end

MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player, passId, purchased)
	if not purchased or not passes[player] then
		return
	end
	for name, id in Config.GamePasses do
		if id == passId then
			passes[player][name] = true
		end
	end
end)

task.spawn(function()
	while true do
		task.wait(120)
		for _, player in Players:GetPlayers() do
			PlayerData.save(player)
		end
	end
end)

game:BindToClose(function()
	for _, player in Players:GetPlayers() do
		PlayerData.save(player)
	end
end)

return PlayerData
