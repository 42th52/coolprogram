import random

fruits = ["사과", "바나나", "포도", "수박", "딸기"]

def pick_random():
    return random.choice(fruits)

for i in range(5):
    print(f"{i+1}번째 과일: {pick_random()}")
