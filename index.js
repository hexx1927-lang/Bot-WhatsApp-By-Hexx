const connect = require("./lib/connection")
const handler = require("./lib/handler")

connect().then(sock => {
  sock.ev.on("messages.upsert", ({ messages }) => {
    handler(sock, messages[0])
  })
})