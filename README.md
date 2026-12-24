# Rally Racers

A top-down pixel-art rally game: forty rallies, one hundred and twenty stages, twenty cars, playable in the browser on phones and computers.

**Play:** https://rcpersico.github.io/Rally_Racers/

- **iPhone:** open the link in Safari → Share → Add to Home Screen.
- **Android:** open it in Chrome → menu → Add to Home screen (or Install app).
- **Computer:** arrow keys or WASD to drive, Space for the handbrake, R to reset, C for the camera, Esc to pause. A gamepad works too.

After the first visit it works offline. Progress is saved on each device.

## Multiplayer
Tap **Multiplayer**, type a name and a password. Everyone who types the same password meets in one lobby (up to eight drivers). The host picks the stage, everyone picks a car, and you race the same stage at the same time with the other cars on the road. Messages go through public MQTT relays (EMQX, HiveMQ, Mosquitto test servers) over secure websockets; the password is turned into a scrambled room name and never sent as typed.
