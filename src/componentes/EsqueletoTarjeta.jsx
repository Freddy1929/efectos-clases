import { Card, CardContent, Grid, Skeleton, Stack } from '@mui/material'

export default function EsqueletoTarjeta({ cantidad = 6 }) {
  return (
    <Grid container spacing={2}>
      {Array.from({ length: cantidad }, (_, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: 'center', mb: 2 }}
              >
                <Skeleton variant="circular" width={48} height={48} />
                <div>
                  <Skeleton variant="text" width={150} height={32} />
                  <Skeleton variant="text" width={90} />
                </div>
              </Stack>
              <Stack spacing={1}>
                <Skeleton variant="text" width="85%" />
                <Skeleton variant="text" width="70%" />
                <Skeleton variant="text" width="45%" />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
