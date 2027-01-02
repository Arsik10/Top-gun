# Pulling Gs 1.5: two-player co-op

Status: approved in conversation (behaviour 2027-01-01, both connection types 2027-01-02).

## Intent

The player and a friend want to fly the campaign and the special operations together. During term they live in the
same school and usually share its Wi-Fi; at home they live far apart. Both situations must work, on phones and PC.

## What they see

- **PLAY TOGETHER** in the main menu. One hosts, the other joins.
- **Nearby:** the friend's phone lists the party by itself on the same Wi-Fi or on one phone's hotspot. No internet.
- **Party code:** six characters, works over the internet from anywhere, and at school when its Wi-Fi keeps devices
  apart (many do). Hosting opens both ways at once, so nobody has to choose.
- The host picks a campaign mission or special operation; both start. Each flies their own jet with its upgrades,
  paint and weapons, and sees the other's name and hull.
- Shot down or crashed: back after 10 seconds behind the friend, as long as the friend is still flying. The mission
  fails when both are down together.
- Both get credits, XP and the stars of a campaign mission. A few more enemies than alone.
- Pausing pauses both. If the connection drops, the host flies on alone; the guest returns to the menu with a message.

## Non-goals

More than two players, voice or text chat, battle modes, playing against each other, accounts.

## Failure would be

Laggy controls on the guest's own jet; kills that do not count; a mission that cannot be finished in co-op; a
stranger in the party; any change to single-player.

## Approaches considered

| Part | Chosen | Not chosen |
|---|---|---|
| Who decides what | Host runs mission, enemies and everyone's hull. Each device flies its own jet and decides its own hits. | Host runs everything: the guest's stick would lag. Identical simulation on both: needs exact determinism. |
| Nearby | The Android app opens a small relay (WebSocket) and announces itself by broadcast; PC joins by address | Wi-Fi Direct: unreliable, permission prompts. |
| Internet | Free public message relays (the three that Trystero uses), all tried at once, encrypted with the party code; upgraded to a direct link when the networks allow it | Direct link only: about 1 in 5 pairs cannot connect. Own server: needs hosting and an account; can be added later as one more address. |

## Rules

- Packets may be lost, repeated or reordered. Everything that must arrive (spawns, kills, damage, radio) is numbered
  and repeated until confirmed.
- Jets of others are shown about 0.1 to 0.25 s in the past and interpolated.
- Nothing received is trusted to be well-formed: sizes, numbers and names are checked; names are shown as text only.
- The relay sees only encrypted data. No names, accounts or device data are sent besides the call sign the player types.
- Single-player code paths stay as they are when there is no party.
