# Tauri File Sender Desktop App

A high-performance, cross-platform desktop application built with [Tauri](https://tauri.app/) and [React](https://reactjs.org/) for sending files over TCP with ease.

---

## Overview

Tauri File Sender is a secure, native desktop app built with Rust and React, designed to send files to configured TCP servers seamlessly. It provides an intuitive interface for managing servers, searching, and monitoring transfer progress.

---

## Features

- Configure multiple TCP servers with IP, port, and status monitoring
- Real-time file transfer progress feedback
- Filter servers by activity status ("active" or "all") and dynamic search by name, IP, or port
- Responsive and clean UI built using React, Tailwind CSS, and Lucide icons
- Native desktop app powered by Tauri for performance and security
- Cross-platform support: Windows, macOS, and Linux

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [Rust](https://www.rust-lang.org/tools/install) toolchain (for Tauri backend)
- Package manager (npm/yarn/pnpm)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/tauri-file-sender.git
   cd tauri-file-sender
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development version:

   ```bash
   npm run tauri dev
   ```

4. Build production binaries:

   ```bash
   npm run tauri build
   ```

---

## Usage

- Launch the app.
- Add servers with IP and port.
- Use the search bar to quickly find servers by name, IP, or port.
- Toggle between viewing all servers or only active ones.
- Select a server from the list.
- Send files to selected servers and monitor progress.

---

## Technologies Used

- **Tauri** - Native desktop app framework with Rust backend
- **React** - Frontend UI
- **Tailwind CSS** - Styling
- **Lucide Icons** - Consistent iconography
- **Zustand** - State management
- **Node.js** - Development environment

---

## Contributing

Contributions are welcome! Please open issues or pull requests on GitHub.

---

## License

[MIT License](LICENSE)

---

## Contact

Created and maintained by [Your Name](https://yourwebsite.com) – [your.email@example.com](mailto:your.email@example.com)

---

## Acknowledgements

Special thanks to the open-source community for Tauri, React, and other libraries powering this project.