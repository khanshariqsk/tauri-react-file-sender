// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{Window, Emitter};
use tokio::io::{AsyncReadExt, AsyncWriteExt, BufReader};
use tokio::fs::File;
use tokio::net::TcpStream;
use std::path::Path;

#[tauri::command]
async fn send_file(
    window: Window,
    file_path: String,
    ip: String,
    port: u16,
) -> Result<(), String> {
    let addr = format!("{}:{}", ip, port);

    // 1. Open file asynchronously
    let file = File::open(&file_path).await.map_err(|e| format!("File open error: {e}"))?;
    let file_meta = file.metadata().await.map_err(|e| format!("Metadata error: {e}"))?;
    let file_size = file_meta.len();
    let file_name = Path::new(&file_path)
        .file_name()
        .ok_or("Bad file name")?
        .to_string_lossy()
        .into_owned();

    // 2. Connect to TCP server with Tokio
    let mut stream = TcpStream::connect(addr).await.map_err(|e| format!("Connect error: {e}"))?;

    // 3. Send header (with trailing newline as your server expects)
    let header = format!("fileName:{}\n", file_name);
    stream.write_all(header.as_bytes()).await.map_err(|e| format!("Header error: {e}"))?;

    // 4. Read chunks from file and upload
    let mut reader = BufReader::new(file);
    let mut buf = vec![0u8; 1024 * 1024]; // 1 MB buffer
    let mut total_bytes = 0u64;

    loop {
        let n = reader.read(&mut buf).await.map_err(|e| format!("Read error: {e}"))?;
        if n == 0 { break; }
        stream.write_all(&buf[..n]).await.map_err(|e| format!("Write error: {e}"))?;
        total_bytes += n as u64;

        let percent = (total_bytes as f64 / file_size as f64) * 100.0;
        // Emit progress, ignore error if frontend not listening
        window.emit("upload-progress", percent).ok();
    }

    window.emit("upload-complete", true).ok();
    Ok(())
}

#[tauri::command]
async fn is_server_online_async(ip: String, port: u16) -> bool {
    let addr = format!("{}:{}", ip, port);
    let timeout = std::time::Duration::from_secs(2);

    tokio::time::timeout(timeout, TcpStream::connect(addr))
        .await
        .map(|res| res.is_ok())
        .unwrap_or(false)
}

#[tokio::main]
async fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![send_file,is_server_online_async])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
