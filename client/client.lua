RegisterNUICallback('npwd:pvpranks:getLeaderboard', function(_, cb)
    local rows = lib.callback.await('pvp_stats:server:getLeaderboard', false, 10)
    if not rows then
        cb({ status = 'error' })
        return
    end
    cb({ status = 'ok', data = rows })
end)

RegisterNUICallback('npwd:pvpranks:getPlayerStats', function(_, cb)
    local row = lib.callback.await('pvp_stats:server:getPlayerStats', false)
    if not row then
        cb({ status = 'error' })
        return
    end
    cb({ status = 'ok', data = row })
end)

RegisterNUICallback('npwd:stats:getFitness', function(_, cb)
    local row = lib.callback.await('pvp_fitness:server:getState', false)
    if not row then
        cb({ status = 'error' })
        return
    end
    cb({ status = 'ok', data = row })
end)
