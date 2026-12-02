import {
  Avatar,
  Card,
  CardContent,
  Link,
  Stack,
  Typography,
} from '@mui/material'
import BusinessIcon from '@mui/icons-material/Business'
import EmailIcon from '@mui/icons-material/Email'

export default function TarjetaUsuario({ usuario }) {
  const { name, username, email, company, website } = usuario

  return (
    <Card
      sx={{
        height: '100%',
        transition: 'transform 0.15s, box-shadow 0.15s',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
            {name[0]}
          </Avatar>
          <div>
            <Typography variant="h6" sx={{ lineHeight: 1.2 }}>
              {name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              @{username}
            </Typography>
          </div>
        </Stack>
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <EmailIcon fontSize="small" color="action" />
            <Typography variant="body2" noWrap>
              {email.toLowerCase()}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <BusinessIcon fontSize="small" color="action" />
            <Typography variant="body2" noWrap>
              {company.name}
            </Typography>
          </Stack>
          <Link
            href={`https://${website}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="body2"
          >
            {website}
          </Link>
        </Stack>
      </CardContent>
    </Card>
  )
}
