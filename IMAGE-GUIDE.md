# Photography guide

The site shows a branded navy panel with an icon wherever a photograph has not been added yet,
so nothing looks broken. Adding photographs is a three-step job:

1. Put your photos in `photos-source/` using the file names below (JPG, PNG or WebP).
2. Run `python3 tools/optimise_images.py`. It makes small WebP versions in `images/` and updates `js/photos.js`.
3. Upload the whole site again.

## What makes a good set

- Real photographs of real work, in natural light, in UK settings (UK door styles, UK number plates).
- Landscape orientation, at least 1000 px wide (hero at least 1600 px), subject in the middle.
- A consistent look across the set: similar colour, lighting and level of detail.
- Only use photos you took yourself or have a licence for. Keep a note of where each came from.
- Avoid cartoons, clipart, obviously staged stock photos and photos with another company's branding.

## Alt text

The description in the right-hand column is used as the image alt text for screen readers and Google.
If a photo shows something different, edit the matching `data-alt` attribute in `index.html` so the text is accurate.

## Site-wide photos

| File | What it should show (also the alt text) |
| --- | --- |
| `photos-source/hero.jpg` | Locksmith repairing the lock on a residential front door |
| `photos-source/about.jpg` | Locksmith carrying a tool case to a customer's front door |

## Service photos (one each, 25 in total)

| File | What it should show (also the alt text) |
| --- | --- |
| `photos-source/services/emergency-locksmith.jpg` | Locksmith helping a customer at the front door of a house after a lockout |
| `photos-source/services/24-hour-locksmith.jpg` | Locksmith working on a front door lock at night using a head torch |
| `photos-source/services/emergency-lockout-service.jpg` | Locksmith opening a locked uPVC front door on a residential street |
| `photos-source/services/burglary-repairs.jpg` | Locksmith repairing a damaged door lock and frame after a break-in |
| `photos-source/services/broken-key-extraction.jpg` | Locksmith removing a snapped key from a door cylinder with fine extraction tools |
| `photos-source/services/residential-locksmith.jpg` | Locksmith fitting a new lock to a timber front door of a terraced house |
| `photos-source/services/commercial-locksmith.jpg` | Locksmith fitting a lock to the glazed front door of a small shop |
| `photos-source/services/lock-change-service.jpg` | Locksmith holding a set of new keys beside a freshly fitted door lock |
| `photos-source/services/lock-replacement.jpg` | Locksmith replacing a worn lock case in the edge of a door |
| `photos-source/services/door-lock-installation.jpg` | Locksmith fitting a new deadlock to a back door |
| `photos-source/services/door-lock-repair.jpg` | Locksmith repairing the lock on a front door with tools laid out beside it |
| `photos-source/services/upvc-door-lock-repair.jpg` | Close-up of a locksmith repairing the lock mechanism on a white uPVC door |
| `photos-source/services/upvc-window-lock-repair.jpg` | Locksmith replacing a handle on a white uPVC window |
| `photos-source/services/multipoint-lock-repair.jpg` | Locksmith inspecting an exposed multipoint locking mechanism on the edge of a door |
| `photos-source/services/window-lock-repair.jpg` | Locksmith repairing a casement window lock on a timber window frame |
| `photos-source/services/jammed-lock-repair.jpg` | Locksmith freeing a jammed door lock with specialist tools |
| `photos-source/services/euro-cylinder-replacement.jpg` | Locksmith measuring and fitting a new euro cylinder in the edge of a door |
| `photos-source/services/anti-snap-lock-installation.jpg` | Locksmith fitting an anti-snap euro cylinder to a composite front door |
| `photos-source/services/mortice-lock-installation-and-repair.jpg` | Locksmith fitting a mortice lock into the edge of a timber door |
| `photos-source/services/smart-lock-installation.jpg` | Locksmith fitting a smart lock to the inside of a front door |
| `photos-source/services/key-cutting.jpg` | Key cutting machine cutting a new brass key |
| `photos-source/services/safe-opening.jpg` | Locksmith working on the door of a closed safe with specialist tools |
| `photos-source/services/auto-locksmith.jpg` | Automotive locksmith working on the door of a parked car |
| `photos-source/services/car-lockout-assistance.jpg` | Locksmith opening the door of a locked car |
| `photos-source/services/car-key-replacement.jpg` | Locksmith holding a new car key beside a vehicle |
