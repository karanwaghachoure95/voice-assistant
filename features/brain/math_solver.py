import re

def solve_math(prompt):
    try:
        expression = re.findall(r'\d+[\+\-\*/]\d+', prompt)
        if expression:
            result = eval(expression[0])
            return f"Answer hai: {result}"
    except:
        return None
