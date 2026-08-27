import React from 'react';
import { TeaGardenTerraceVisual } from './TeaGardenTerraceVisual';

interface GardenPlotGridProps {
  onOpenPlantModal: (plotId: number) => void;
  onOpenWaterModal: () => void;
  onNavigateToField: () => void;
}

export const GardenPlotGrid: React.FC<GardenPlotGridProps> = ({
  onOpenPlantModal,
  onOpenWaterModal,
  onNavigateToField,
}) => {
  return (
    <TeaGardenTerraceVisual
      onOpenPlantModal={onOpenPlantModal}
      onOpenWaterModal={onOpenWaterModal}
      onNavigateToField={onNavigateToField}
    />
  );
};
