import sys
import time
import random


class User:
    def __init__(self, username, password):
        self.username = username
        self.password = password
        self.points = 0
        self.watched_videos = []
        self.completed_tasks = []
        self.redeemed_rewards = []

    def watch_video(self, video):
        if video in self.watched_videos:
            print(
                f"You have already watched '{video.title}'. "
                "No points earned this time."
            )
            return

        print(f"Watching '{video.title}' ({video.length} minutes)...")
        time.sleep(1)  # simulated delay

        points_earned = video.length * video.point_rate
        self.points += points_earned
        self.watched_videos.append(video)

        print(f"Video watched. You earned {points_earned} points!")

    def complete_task(self, task):
        if task in self.completed_tasks:
            print(
                f"You have already completed the task "
                f"'{task.description}'. No points earned."
            )
            return

        print(f"Completing task: {task.description}...")
        time.sleep(1)  # simulated delay

        self.points += task.points
        self.completed_tasks.append(task)

        print(f"Task completed! You earned {task.points} points!")

    def redeem(self, reward):
        if self.points < reward.cost:
            print(
                f"Insufficient points to redeem {reward.name}. "
                f"You need {reward.cost - self.points} more points."
            )
            return False

        self.points -= reward.cost
        self.redeemed_rewards.append(reward)

        print(
            f"Successfully redeemed '{reward.name}' "
            f"for {reward.cost} points."
        )
        return True

    def show_status(self):
        print(f"\nUser: {self.username}")
        print(f"Points: {self.points}")
        print(f"Videos watched: {[v.title for v in self.watched_videos]}")
        print(
            f"Tasks completed: "
            f"{[t.description for t in self.completed_tasks]}"
        )
        print(
            f"Rewards redeemed: "
            f"{[r.name for r in self.redeemed_rewards]}"
        )
        print("-" * 40)


class Video:
    def __init__(self, title, length, category, point_rate=10):
        self.title = title
        self.length = length  # duration in minutes
        self.category = category
        self.point_rate = point_rate  # points per minute


class Task:
    def __init__(self, description, points):
        self.description = description
        self.points = points


class Reward:
    def __init__(self, name, cost, description):
        self.name = name
        self.cost = cost
        self.description = description


class RegardeBucksPlatform:
    def __init__(self):
        self.users = {}
        self.videos = []
        self.tasks = []
        self.rewards = []
        self.logged_in_user = None
        self.init_sample_data()

    def init_sample_data(self):
        # Sample videos
        self.videos.extend([
            Video("Python Tutorial", 10, "Education", point_rate=12),
            Video("Funny Cats Compilation", 5, "Entertainment", point_rate=8),
            Video("News Today", 7, "News", point_rate=10),
            Video("How to Bake a Cake", 12, "Cooking", point_rate=11),
            Video("Yoga for Beginners", 15, "Fitness", point_rate=9),
            Video("Advanced Guitar Lessons", 20, "Music", point_rate=13),
        ])

        # Sample tasks
        self.tasks.extend([
            Task("Share RegardeBucks on Twitter", 50),
            Task("Refer a friend", 100),
            Task("Complete your profile", 30),
            Task("Daily login", 20),
        ])

        # Sample rewards
        self.rewards.extend([
            Reward(
                "Amazon Gift Card $5",
                500,
                "Get a $5 Amazon gift card"
            ),
            Reward(
                "Coffee Coupon",
                150,
                "Free coffee at partner cafes"
            ),
            Reward(
                "Spotify Premium 1 Month",
                1000,
                "Enjoy 1 month of Spotify Premium"
            ),
            Reward(
                "Movie Ticket",
                350,
                "Redeem for a movie ticket"
            ),
        ])

    def register_user(self):
        print("\n-- Register User --")
        username = input("Enter username: ").strip()

        if username in self.users:
            print(
                "Username already exists. "
                "Please choose a different username."
            )
            return

        password = input("Enter password: ").strip()
        self.users[username] = User(username, password)

        print(f"User '{username}' registered successfully!")

    def login_user(self):
        print("\n-- User Login --")
        username = input("Username: ").strip()
        password = input("Password: ").strip()

        user = self.users.get(username)
        if not user or user.password != password:
            print("Invalid username or password.")
            return

        self.logged_in_user = user
        print(f"Welcome back, {username}!")

    def logout_user(self):
        if self.logged_in_user:
            print(f"User '{self.logged_in_user.username}' logged out.")
            self.logged_in_user = None
        else:
            print("No user is currently logged in.")

    def show_videos(self):
        print("\n-- Available Videos --")
        if not self.videos:
            print("No videos available right now.")
            return

        for idx, video in enumerate(self.videos, 1):
            print(
                f"[{idx}] {video.title} "
                f"[{video.category}] - "
                f"{video.length} min - "
                f"{video.point_rate} pts/min"
            )

    def show_tasks(self):
        print("\n-- Available Tasks --")
        if not self.tasks:
            print("No tasks available right now.")
            return

        for idx, task in enumerate(self.tasks, 1):
            print(f"[{idx}] {task.description} - {task.points} points")

    def show_rewards(self):
        print("\n-- Rewards Store --")
        if not self.rewards:
            print("No rewards available currently.")
            return

        for idx, reward in enumerate(self.rewards, 1):
            print(
                f"[{idx}] {reward.name} - "
                f"Cost: {reward.cost} pts - "
                f"{reward.description}"
            )

    def watch_video(self):
        if not self.logged_in_user:
            print("You must login first to watch videos.")
            return

        self.show_videos()
        choice = input(
            "Enter video number to watch (or 'b' to go back): "
        ).strip()

        if choice.lower() == "b":
            return

        try:
            idx = int(choice) - 1
            video = self.videos[idx]
            self.logged_in_user.watch_video(video)
        except (ValueError, IndexError):
            print("Invalid input.")

    def complete_task(self):
        if not self.logged_in_user:
            print("You must login first to complete tasks.")
            return

        self.show_tasks()
        choice = input(
            "Enter task number to complete (or 'b' to go back): "
        ).strip()

        if choice.lower() == "b":
            return

        try:
            idx = int(choice) - 1
            task = self.tasks[idx]
            self.logged_in_user.complete_task(task)
        except (ValueError, IndexError):
            print("Invalid input.")

    def redeem_reward(self):
        if not self.logged_in_user:
            print("You must login first to redeem rewards.")
            return

        self.show_rewards()
        choice = input(
            "Enter reward number to redeem (or 'b' to go back): "
        ).strip()

        if choice.lower() == "b":
            return

        try:
            idx = int(choice) - 1
            reward = self.rewards[idx]
            self.logged_in_user.redeem(reward)
        except (ValueError, IndexError):
            print("Invalid input.")

    def show_user_status(self):
        if not self.logged_in_user:
            print("You must login first to view status.")
            return

        self.logged_in_user.show_status()

    def main_menu(self):
        while True:
            print("\n=== RegardeBucks Platform ===")
            print("1. Register")
            print("2. Login")
            print("3. Logout")
            print("4. Watch Video")
            print("5. Complete Task")
            print("6. Redeem Reward")
            print("7. Show My Status")
            print("8. Exit")

            choice = input("Choose an option: ")

            if choice == "1":
                self.register_user()
            elif choice == "2":
                self.login_user()
            elif choice == "3":
                self.logout_user()
            elif choice == "4":
                self.watch_video()
            elif choice == "5":
                self.complete_task()
            elif choice == "6":
                self.redeem_reward()
            elif choice == "7":
                self.show_user_status()
            elif choice == "8":
                print("Goodbye!")
                sys.exit()
            else:
                print("Invalid option. Please try again.")


if __name__ == "__main__":
    platform = RegardeBucksPlatform()
    platform.main_menu()
