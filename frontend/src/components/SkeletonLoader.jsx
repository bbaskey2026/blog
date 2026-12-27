import React from "react";
import { Box, Grid, Skeleton, Stack } from "@mui/material";

export const BlogListSkeleton = () => (
  <Box sx={{ maxWidth: 1120, mx: "auto", my: 3, px: 2.5 }} aria-busy="true" aria-label="Loading blogs">
    <Grid container spacing={3} sx={{ mb: 4, p: 2, border: "1px solid #eef0f3", borderRadius: 3 }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Skeleton variant="rounded" height={240} />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Stack spacing={1.5} justifyContent="center" height="100%">
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Skeleton variant="circular" width={36} height={36} />
            <Skeleton variant="text" width={140} />
          </Stack>
          <Skeleton variant="text" width="85%" height={36} />
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="70%" />
        </Stack>
      </Grid>
    </Grid>

    <Grid container spacing={3}>
      {Array.from({ length: 6 }).map((_, idx) => (
        <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack spacing={1.5} sx={{ p: 1.75, border: "1px solid #eef0f3", borderRadius: 3 }}>
            <Skeleton variant="rounded" height={170} />
            <Stack direction="row" spacing={1} alignItems="center">
              <Skeleton variant="circular" width={28} height={28} />
              <Skeleton variant="text" width={110} />
            </Stack>
            <Skeleton variant="text" width="90%" height={28} />
            <Skeleton variant="text" width="100%" />
          </Stack>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export const BlogDetailSkeleton = () => (
  <Box sx={{ maxWidth: 900, mx: "auto", p: 2.5 }} aria-busy="true" aria-label="Loading blog">
    <Skeleton variant="rounded" width={80} height={32} sx={{ mb: 2.5 }} />
    <Skeleton variant="text" width="75%" height={46} sx={{ mb: 2 }} />
    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="text" width={260} />
    </Stack>
    <Skeleton variant="rounded" width="100%" height={320} sx={{ mb: 3 }} />
    <Skeleton variant="text" width="100%" />
    <Skeleton variant="text" width="95%" />
    <Skeleton variant="text" width="88%" sx={{ mb: 3 }} />
    <Skeleton variant="rounded" width="100%" height={110} />
  </Box>
);

export const AuthBlogListSkeleton = () => (
  <Stack spacing={2} aria-busy="true" aria-label="Loading your blogs">
    <Skeleton variant="text" width={220} height={28} />
    {Array.from({ length: 3 }).map((_, idx) => (
      <Stack key={idx} spacing={1} sx={{ p: 2.25, border: "1px solid #eef0f3", borderRadius: 2.5 }}>
        <Skeleton variant="text" width="65%" height={30} />
        <Skeleton variant="text" width={80} />
        <Skeleton variant="text" width={240} />
        <Stack direction="row" spacing={1.5} sx={{ pt: 0.5 }}>
          <Skeleton variant="rounded" width={76} height={34} />
          <Skeleton variant="rounded" width={86} height={34} />
        </Stack>
      </Stack>
    ))}
  </Stack>
);
