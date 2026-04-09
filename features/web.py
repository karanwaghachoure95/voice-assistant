import webbrowser

def open_google():
    webbrowser.open("https://www.google.com")

def search_google(query):
    webbrowser.open(f"https://www.google.com/search?q={query}")
