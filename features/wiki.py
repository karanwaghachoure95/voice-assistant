import wikipedia

def search_wikipedia(topic):
    return wikipedia.summary(topic, sentences=2)
