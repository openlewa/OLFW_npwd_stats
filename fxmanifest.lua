fx_version 'cerulean'
game 'gta5'
-- NPWD loads this app inside its own NUI, so Enhanced strict mode would block the callbacks.
nui_callback_strict_mode 'false'

name 'npwd_stats'
author 'openlewa'
description 'Stats, fitness, and hotzone values as NPWD phone app'
version '1.0.0'
lua54 'yes'

shared_script '@ox_lib/init.lua'
client_script 'client/client.lua'

ui_page 'web/dist/index.html'

files {
    'web/dist/index.html',
    'web/dist/**/*',
}

dependencies {
    'npwd',
    'ox_lib',
    'pvp-killfeed-stats',
    'pvp-fitness',
}
