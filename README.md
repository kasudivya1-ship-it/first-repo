# Krikbuzz Live – AI-Powered Real-Time Cricket Match Centre

A college project prototype built with HTML, CSS, JavaScript and Python (Flask).

## Features
- Cricket match-centre dashboard
- Batting and bowling player statistics
- Recent-ball display
- AI-style match insights: win estimate, current run rate and required run rate
- Simulated ball-by-ball demo updates
- Responsive layout for desktop and mobile

## Requirements
- Python 3.9 or newer
- Visual Studio Code
- Python extension for VS Code (recommended)

## Run in VS Code

1. Extract `Krikbuzz_Live_Project.zip`.
2. Open the extracted `krikbuzz_live` folder in VS Code.
3. Open Terminal → New Terminal.
4. Create a virtual environment:

   **Windows**
   ```powershell
   py -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

   If PowerShell blocks activation, use Command Prompt:
   ```cmd
   venv\Scripts\activate.bat
   ```

5. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

6. Start the application:
   ```bash
   python app.py
   ```

7. Open this address in your browser:
   `http://127.0.0.1:5000`

## Project structure

```text
krikbuzz_live/
├── app.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

## Important note about live scores and AI
This starter project uses sample match information and simulated ball updates. It does not connect to a live cricket feed. For real live scores, connect a licensed cricket-data provider and map its response into the `/api/match` route. Check the provider's pricing, usage limits and attribution requirements.

The current match insight is a transparent rule-based estimate, not a trained machine-learning model and not an official betting or match prediction. It is included to demonstrate how match data can be analysed.

## Suggested future enhancements
- Connect a live cricket API
- Add team and player search
- Store match history in SQLite
- Train and evaluate a prediction model using historical match data
- Add user login and favourites
