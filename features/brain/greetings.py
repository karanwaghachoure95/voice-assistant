def handle_greetings(prompt):
    if any(word in prompt for word in ["hello", "hi", "hey"]):
        return "Hello bhai! Kaise help karu?"
