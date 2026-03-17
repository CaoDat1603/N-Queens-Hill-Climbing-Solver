# N-Queens Hill Climbing Solver
This project implements a Hill Climbing algorithm to solve the N-Queens problem, where the goal is to place N queens on an N×N chessboard such that no two queens attack each other.
# Run the Project
1. Open generate_state.py

2. Locate the following section:
```bash
# ===== TEST =====
n = 8
queens = [(3,3),(4,0),(4,4),(5,1),(5,5),(5,7),(6,2),(6,6)]
```
- n: size of the board (N × N)

- queens: list of queen positions in (row, column) format

3. Generate data:
```bash
python backend/generate_state.py
```

4. Run the frontend:
Open index.html with Live Server
