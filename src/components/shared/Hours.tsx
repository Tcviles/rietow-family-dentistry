import { Grid, Typography } from '@mui/material';
import { officeHours } from '../../data/officeHours';

function Hours() {
  return (
    <Grid
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: '10px',
        padding: 2,
        textAlign: 'center',
        height: '100%',
      }}
    >
      <Grid
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          mb: 2,
          '& img': {
            width: '80%',
            aspectRatio: '4 / 3',
            borderRadius: '5%',
          },
        }}
      >
        <img src={require("../../assets/OfficeShot.webp")} alt="Our Office" />
      </Grid>

      <Typography variant="h5" gutterBottom>
        Office Hours
      </Typography>

      {officeHours.map(({ day, hours }) => (
        <Typography key={day} variant="body1" sx={{ whiteSpace: 'pre-line' }}>
          {day}: {hours}
        </Typography>
      ))}
    </Grid>
  );
}

export default Hours;
