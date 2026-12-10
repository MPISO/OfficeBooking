# Velune – Office Booking

Velune is a simple website for booking workspaces in Helsinki. Visitors can browse the offices, see the details and location of each one, and fill in a booking form for half a day or a full day.

Made for the Software Engineering course at Centria University of Applied Sciences.

**Live demo:** https://mpiso.github.io/OfficeBooking/

## Pages

| Page | What it does |
|---|---|
| `index.html` | Front page with the list of offices |
| `officedetails.html` | Photos, description, prices, capacity and map of one office |
| `booking.html` | Booking form with a live price summary and a confirmation |

## Run it on your computer

No installation is needed.

1. Download or clone the repository.
2. Open `index.html` in a browser. In VS Code you can also right-click it and choose **Open with Live Server**.

## Folders

- `css/` – styles (`styles.css` is the shared base, plus one file for the navbar, offices and booking page)
- `js/` – scripts (`offices-data.js` holds the information of all offices)
- `images/` and `fonts/` – pictures and fonts

## Changing the offices

All office information (name, price, capacity, address, photos) is in `js/offices-data.js`. Edit that one file and the front page, details page and booking page all update.

## Technologies

HTML, CSS and plain JavaScript. No frameworks and no build step. Hosted with GitHub Pages.

## Good to know

- The booking form is a front-end demo. The data is not saved or sent anywhere.
- The office photos come from Unsplash. If a photo does not load, a fallback image is shown.

## Working in the team

- Tasks and user stories are in Jira.
- Work is done on a branch, then merged to `main` with a pull request that another team member reviews.
- Changes to `main` are published automatically by GitHub Pages.
