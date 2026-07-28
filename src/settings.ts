module powerbi.extensibility.visual {
    "use strict";
    import DataViewObjectsParser = powerbi.extensibility.utils.dataview.DataViewObjectsParser;

export class VisualSettings extends DataViewObjectsParser {
    public TreeVizSettings: TreeVizSettings = new TreeVizSettings();
    public TreeVizFormat: TreeVizFormat = new TreeVizFormat();
    public DataPoint: DataPointSettings = new DataPointSettings();
    public BrandColors: BrandColors = new BrandColors();
}
    export class TreeVizSettings {
      // Show measures and bars
        public showMeasure: boolean = true;
      // Drill into blank values
        public drillBlank: boolean = true; 
      // Drill into empty values
        public drillEmpty: boolean = true;        
      // Limit number of children
        public showLimit: number = 5;
      // Default drilldown
        public defaultDrillDown: number = 3;
      }

      export class TreeVizFormat {
        // Box background color
          public boxbg: string = "#d0eef7";
        // Box border color
          public lines: string = "#475052";
        // Radius of data values
          public rx: number = 0;
        // Radius of substitution values
          public Rx: number = 30;
      }

      export class DataPointSettings {public fill: string = "#01B8AA";}

      export class BrandColors {
        public mskColor: string = "#0078D4";
        public hlcColor: string = "#000000";

        public eastColor: string = "#00A86B"; 
        public westColor: string = "#0EA5E9"; 

        public inColor: string = "#F28C28";
        public outColor: string = "#6B46C1";

        public insideColor: string = "#8B5CF6";

        public partialInColor: string = "#EC4899";
        public partialOutColor: string = "#DC2626";

        public outsideColor: string = "#D4A017";
    }
}
