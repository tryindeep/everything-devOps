# EC2 Deployment Notes: Nginx Reverse Proxy, PM2 & Vi Shortcuts

Everything learned while deploying multiple Node.js apps (`shoesapp.tridip.me` on port `8080` and `clothsapp.tridip.me` on port `8081`) on an Ubuntu EC2 server (`16.176.196.216`).

---

## 1. DNS Setup
Create **A records** in your domain provider pointing each subdomain to your EC2 public IP:
- `shoesapp` -> `16.176.196.216`
- `clothsapp` -> `16.176.196.216`

*(Also ensure **HTTP Port 80** is allowed in your AWS EC2 Security Group Inbound Rules.)*

---

## 2. Running Multiple Apps with PM2
Start each app on its own unique port with a distinct name:

```bash
# Start first app (Port 8080)
pm2 start index.js --name shoesapp

# Start second app (Port 8081)
pm2 start index.js --name clothsapp

# Save process list so apps restart after EC2 reboot
pm2 save
pm2 startup
```

### Troubleshooting & Monitoring PM2
```bash
pm2 ls                     # Check if apps are 'online' or 'errored'
pm2 logs 1 --lines 30      # View crash logs for process ID 1
pm2 delete all             # Stop and remove all PM2 processes
sudo ss -tulpn | grep -E '8080|8081'  # Verify which ports are actively listening
```

---

## 3. Nginx Reverse Proxy Setup (`/etc/nginx/nginx.conf`)

### Paste the Full Config in One Command
```bash
sudo tee /etc/nginx/nginx.conf > /dev/null << 'EOF'
events {
    # Event directives...
}

http {
    # Route 1: shoesapp.tridip.me -> port 8080
    server {
        listen 80;
        server_name shoesapp.tridip.me;

        location / {
            proxy_pass http://localhost:8080;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }

    # Route 2: clothsapp.tridip.me -> port 8081
    server {
        listen 80;
        server_name clothsapp.tridip.me;

        location / {
            proxy_pass http://localhost:8081;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }
}
EOF
```

### Test, Restart & Inspect Nginx
```bash
sudo nginx -t                  # Test configuration syntax
sudo systemctl restart nginx   # Restart Nginx to apply changes
sudo systemctl reload nginx    # Reload without downtime
sudo cat /etc/nginx/nginx.conf # View current config file
```

### Restore Default Nginx Config (If Accidentally Deleted with `rm`)
```bash
sudo apt-get update && sudo apt-get install --reinstall -o Dpkg::Options::="--force-confmiss" nginx-common nginx
```

---

## 4. Terminal & `vi` Editor Shortcuts

### Empty a File Safely from Terminal (Without Deleting the File)
```bash
sudo truncate -s 0 /etc/nginx/nginx.conf
```

### Inside `vi` / `vim` (Always press `Esc` first to exit Insert Mode)
- **Delete all text in file:** `ggdG` (or type `:%d` + `Enter`)
- **Select & delete specific lines:** Press `Shift + V`, highlight lines with arrow keys, press `d`
- **Select & delete characters:** Press `v`, highlight characters, press `d`
- **Paste cleanly without broken indentation:** Type `:set paste` + `Enter`, then press `i` and paste
- **Undo last mistake:** `u`
- **Save and exit:** `:wq` + `Enter`
- **Exit without saving:** `:q!` + `Enter`

---

## 5. Common Errors & What They Mean
- **`Cannot GET /`:** Nginx and DNS are working; your Express server is running on that port, it just has no `/` route defined.
- **`502 Bad Gateway`:** Nginx is working, but your Node.js app on that port (`8080` or `8081`) is crashed, stopped, or running on the wrong port.
