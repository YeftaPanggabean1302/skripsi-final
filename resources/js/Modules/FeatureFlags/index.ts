import { EFFNavigationType } from "./Entity/Flags";

export const featureFlagConfigs = {
    ffTableNavigateToDetail:
        process.env.MIX_FF_TABLE_NAVIGATE_TO_DETAIL || EFFNavigationType.Button,
};
