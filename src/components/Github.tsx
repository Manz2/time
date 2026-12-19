import { Box, Tooltip, Typography } from '@mui/material';

export const GitHub = () => {
  return (
    <Box sx={{ marginTop: 4, textAlign: 'center' }}>
      <Tooltip title="GitHub Repository">
        <a
          href="https://github.com/Manz2/time"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="github-link"
        >
          <img
            src="/github.png"
            alt="GitHub"
            style={{ width: '40px', height: '40px' }}
            data-testid="github-image"
          />
        </a>
      </Tooltip>
      <Typography
        variant="caption"
        color="text.secondary"
        component="p"
        data-testid="app-version"
      >
        {__APP_VERSION__}
      </Typography>
    </Box>
  );
};
