import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?q=80&w=1200&auto=format&fit=crop";

  const HOT_URL =
    "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
  const COLD_URL =
    "https://plus.unsplash.com/premium_photo-1688429242589-7a0b8e7349a4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29vbCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D%3D";
  const RAINY_URL =
    "https://images.unsplash.com/photo-1599806112354-67f8b5425a06?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";

  return (
    <div className="InfoBox">
      <Card sx={{ maxWidth: 400, margin: "20px auto", borderRadius: "12px" }}>
        <CardMedia
          sx={{ height: 180 }}
          image={
            info.humidity > 80 ? RAINY_URL : info.temp > 25 ? HOT_URL : COLD_URL
          }
          title="Weather Image"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city || "Unknown City"}
            {info.humidity > 80 ? (
              <ThunderstormIcon />
            ) : info.temp > 25 ? (
              <WbSunnyIcon />
            ) : (
              <AcUnitIcon />
            )}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Temperature = {info.temp ?? "N/A"}°C
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Min Temp = {info.tempMin ?? "N/A"}°C
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Max Temp = {info.tempMax ?? "N/A"}°C
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Humidity = {info.humidity ?? "N/A"}%
          </Typography>

          <Typography variant="body2" color="text.secondary">
            The weather can be described as {info.weather ?? "N/A"} and feels
            like {info.feelsLike ?? "N/A"}°C
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
