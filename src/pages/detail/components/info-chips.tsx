import React from "react";
import { Stack, Chip } from "@mui/material";
import * as Icons from "@mui/icons-material";

export const InfoChips: React.FC<{ info?: any[] }> = ({ info }) => {
  if (!info) return null;
  return (
    <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap", gap: 1 }}>
      {info.map((item, index) => {
        const IconComponent = (Icons as any)[item.icon] || Icons.HelpOutlined;
        return (
          <Chip
            key={index}
            icon={<IconComponent />}
            label={item.value}
            color={item.color || "default"}
            variant="outlined"
          />
        );
      })}
    </Stack>
  );
};
