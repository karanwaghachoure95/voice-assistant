from features.brain.greetings import handle_greetings
from features.brain.programming import handle_programming
from features.brain.general import handle_general
from features.brain.logic import handle_logic
from features.brain.math_solver import solve_math
from features.brain.fallback import fallback_response

def get_ai_response(prompt):
    prompt = prompt.lower()

    if handle_greetings(prompt):
        return handle_greetings(prompt)

    if handle_programming(prompt):
        return handle_programming(prompt)

    if handle_general(prompt):
        return handle_general(prompt)

    if handle_logic(prompt):
        return handle_logic(prompt)

    if solve_math(prompt):
        return solve_math(prompt)

    return fallback_response(prompt)
