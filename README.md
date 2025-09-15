# Universal MCP Server

An open-source, modular MCP (Model Context Protocol) server designed to connect Large Language Models to various real-world applications. This project provides a core engine and pluggable service connectors, starting with a powerful integration for WhatsApp.

## Features

-   **Modular Architecture:** Easily extend the server by adding new service connectors (e.g., Telegram, Discord).
-   **Stateful WhatsApp Connection:** Uses `whatsapp-web.js` to connect to your personal WhatsApp account, maintaining the session so you don't have to scan the QR code on every restart.
-   **Standardized Tools:** Exposes application functionalities as well-defined MCP tools that any compatible AI agent can use.
-   **Configurable:** Easy setup via a simple configuration file.

## Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   A personal WhatsApp account

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/universal-mcp-server.git](https://github.com/your-username/universal-mcp-server.git)
    cd universal-mcp-server
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure:**
    Copy the `config/default.json` file if you need to make changes. The default settings should work for a local setup.

### Running the Server

1.  **Start the server:**
    ```bash
    npm start
    ```

2.  **Authenticate with WhatsApp:**
    On the first run, a QR code will appear in your terminal. Scan it using the WhatsApp app on your phone (Settings > Linked Devices > Link a Device).

3.  **Verify:**
    Once connected, you will see a "WhatsApp Connector is ready!" message. Your MCP server is now running and ready to accept requests.

## Available Tools

You can get a live list of all available tools and their required parameters by navigating to `http://localhost:3000/tools` in your browser.

**Example Tools (WhatsApp):**

-   `whatsapp.sendMessage(chatId, message)`
-   `whatsapp.getChats()`

*(More tools to be added)*

## How to Contribute

We welcome contributions! If you would like to add a new service connector or improve an existing one, please see our contribution guidelines (you will need to create this file later).

---
*Disclaimer: This project uses unofficial methods to connect to WhatsApp. This is against their Terms of Service and may put your account at risk of being banned. Use responsibly and at your own risk.*
