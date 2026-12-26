# PROJECT REPORT
## Krikbuzz Live: An AI-Powered Real-Time Cricket Match Centre

### 1. Abstract
Krikbuzz Live is a web-based cricket match centre designed to present match information in a clear and interactive format. The system displays a featured match score, innings details, player statistics and recent ball outcomes. It also calculates basic match indicators such as current run rate, required run rate and an estimated chasing-team win probability. The prototype is developed using HTML, CSS and JavaScript for the frontend and Python Flask for backend services. Sample data and simulated ball updates are used for the academic demonstration. The project can be extended by integrating a licensed live cricket data provider and a machine-learning model trained on historical match data.

### 2. Problem Statement
Cricket fans often need to visit multiple platforms to follow scores, player performance and match analysis. Basic scoreboards show numerical information but may not explain the match situation in an accessible way. Krikbuzz Live aims to bring score information, player statistics and simple analytical insights together in one responsive web application.

### 3. Objectives
- Develop a responsive cricket score dashboard.
- Display batting, bowling and match information.
- Calculate current and required run rates.
- Provide an estimated match-win indicator.
- Demonstrate automatic updates through simulated ball events.
- Build a foundation that can later connect to a real cricket data API.

### 4. Technologies Used
- Frontend: HTML5, CSS3, JavaScript
- Backend: Python 3, Flask
- Data exchange: JSON and HTTP endpoints
- Development environment: Visual Studio Code

### 5. System Modules
1. Dashboard module – displays match and innings information.
2. Score module – presents runs, wickets, overs and recent balls.
3. Player module – displays batter and bowler statistics.
4. Analysis module – calculates run rates and a rule-based win estimate.
5. Demo update module – simulates the outcome of the next ball.

### 6. Methodology
The browser loads the dashboard page from the Flask server. JavaScript requests match data from backend JSON endpoints and updates the page. The analysis endpoint calculates match indicators from the current score, overs, wickets and target. The demo-update endpoint generates a simulated ball outcome and updates the sample score.

### 7. Expected Outcome
The application provides a working demonstration of a cricket match centre with a responsive interface, backend APIs and basic analytical insights. It demonstrates how web technologies and data analysis can be combined in a sports application.

### 8. Limitations
The submitted prototype uses sample data and simulated ball events. Its win estimate is rule-based and is not a trained AI model. Real-time score delivery and machine-learning predictions require external data, model development, testing and evaluation.

### 9. Future Scope
The system can be improved by integrating a licensed cricket API, adding historical match storage, training a machine-learning model on verified datasets, supporting multiple matches and introducing player/team search.

### 10. Conclusion
Krikbuzz Live demonstrates a practical approach to building a cricket information platform using frontend web technologies and a Python backend. The prototype combines match display, player statistics and basic match analysis in a single application and provides a foundation for future real-time and machine-learning features.
