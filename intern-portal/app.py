from flask import Flask, jsonify, request, send_from_directory
import os

app = Flask(__name__, static_folder='.', static_url_path='')

# Dummy data for demonstration
intern_data = {
    'john_doe': {
        'name': 'John Doe',
        'referral_code': 'johndoe2025',
        'donations': 1250,
    },
    'jane_smith': {
        'name': 'Jane Smith',
        'referral_code': 'janesmith2025',
        'donations': 2500,
    },
}

leaderboard_data = [
    {'name': 'Alex', 'donations': 5000},
    {'name': 'Jane Smith', 'donations': 2500},
    {'name': 'John Doe', 'donations': 1250},
    {'name': 'Sarah', 'donations': 800},
]

# A simple REST API endpoint to return intern data
@app.route('/api/intern/<username>')
def get_intern_data(username):
    # Fetch data from our dummy dictionary
    data = intern_data.get(username.lower(), None)
    if not data:
        # If user not found, create a dummy entry
        data = {
            'name': username,
            'referral_code': f'{username.lower().replace(" ", "")}2025',
            'donations': 0,
        }
    return jsonify(data)

# Optional: A simple REST API endpoint for the leaderboard
@app.route('/api/leaderboard')
def get_leaderboard():
    return jsonify(leaderboard_data)

# Serve the static files (HTML, CSS, JS) from the root directory
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

if __name__ == '__main__':
    app.run(debug=True)