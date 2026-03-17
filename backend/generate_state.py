import json
import random

def count_attacks(queens):
    h = 0
    pairs = []

    for i in range(len(queens)):
        for j in range(i + 1, len(queens)):
            r1, c1 = queens[i]
            r2, c2 = queens[j]

            if r1 == r2 or c1 == c2 or abs(r1 - r2) == abs(c1 - c2):
                h += 1
                pairs.append([[r1, c1], [r2, c2]])

    return h, pairs


def find_queen_in_col(queens, col):
    for i, (r, c) in enumerate(queens):
        if c == col:
            return i
    return None


def compute_board(n, queens):
    board = []

    for r in range(n):
        row = []
        for c in range(n):
            if (r, c) in queens:
                row.append("Q")
            else:
                idx = find_queen_in_col(queens, c)
                if idx is None:
                    row.append("x")
                else:
                    new_state = queens.copy()
                    new_state[idx] = (r, c)
                    h_new, _ = count_attacks(new_state)
                    row.append(h_new)
        board.append(row)

    return board


def get_best_move(n, queens):
    best_h = None
    best_moves = []

    for i in range(len(queens)):
        r, c = queens[i]

        for new_r in range(n):
            if new_r != r:
                new_state = queens.copy()
                new_state[i] = (new_r, c)

                h_new, _ = count_attacks(new_state)

                if best_h is None or h_new < best_h:
                    best_h = h_new
                    best_moves = [new_state]
                elif h_new == best_h:
                    best_moves.append(new_state)

    return random.choice(best_moves), best_h


def hill_climb_steps(n, queens):
    steps = []

    while True:
        h, pairs = count_attacks(queens)

        steps.append({
            "queens": queens.copy(),
            "h": h,
            "pairs": pairs,
            "board": compute_board(n, queens)
        })

        if h == 0:
            break

        new_q, new_h = get_best_move(n, queens)

        if new_h > h:
            break

        queens = new_q

    return steps

# ===== TEST =====
n = 8
queens = [(3,3),(4,0),(4,4),(5,1),(5,5),(5,7),(6,2),(6,6)]

steps = hill_climb_steps(n, queens)

with open("../data/steps.json", "w") as f:
    json.dump({
        "n": n,
        "steps": steps
    }, f, indent=2)

print("✅ Done")