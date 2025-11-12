const socket = io();
console.log("script.js loaded");


if (navigator.geolocation) {
  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      console.log(" Sending location:", latitude, longitude);

      socket.emit("send-location", { latitude, longitude });
    },
    (error) => {
      console.error(" Geolocation error:", error);
    },
    { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
  );
}


const map = L.map("map").setView([28.6139, 77.2090], 16);


L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 20,
  attribution: "© OpenStreetMap",
}).addTo(map);


const markers = {};


socket.on("receive-location", (data) => {
  console.log("Received data:", data);

  const { id, latitude, longitude } = data;
  map.setView([latitude, longitude], 16);

  if (markers[id]) {
    markers[id].setLatLng([latitude, longitude]);
  } else {
    markers[id] = L.marker([latitude, longitude]).addTo(map);
    console.log("Marker added for user:", id);
  }
});


socket.on("user-disconnected", (id) => {
  if (markers[id]) {
    map.removeLayer(markers[id]);
    delete markers[id];
    console.log("Marker removed for user:", id);
  }
});
