def greet(name: str) -> str:
    return f"안녕하세요, {name}님!"

def add(a: int, b: int) -> int:
    return a + b

if __name__ == "__main__":
    print(greet("세상"))
    print(add(3, 7))
