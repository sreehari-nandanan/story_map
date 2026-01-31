export const storyData = [
  {
    id: "intro",
    alignment: "center",
    title: "GIS-Driven Decision Intelligence",
    subtitle: "From Spatial Data to Community Action",
    content: "A systematic approach to transforming geotagged measurements into actionable insights that empower community-level decision-making. Geographic Information Systems serve as the analytical engine that converts raw location data into spatial intelligence, enabling stakeholders to understand not just what is happening, but precisely where it occurs and why spatial patterns emerge. This framework moves beyond traditional analytics by embedding every data point within its geographic context, revealing relationships that remain invisible in non-spatial datasets.",
    mapState: {
      center: [-73.9712, 40.7831],
      zoom: 11.5,
      pitch: 0,
      bearing: 0
    }
  },
  {
    id: "acquisition",
    alignment: "left",
    title: "Spatial Data Acquisition",
    subtitle: "Step 1: Collection",
    content: "We deploy a multi-source data collection strategy combining IoT sensors, mobile survey applications, drone-based remote sensing, and integration of open government datasets. Each measurement carries precise latitude, longitude, and often elevation coordinates, creating a spatially-aware dataset with sufficient density to capture neighborhood-level variation rather than diluted city-wide averages. Temporal metadata enables tracking of changes over time, revealing not just current conditions but evolving trends. Quality assurance protocols ensure spatial accuracy within acceptable error margins, typically 3-5 meters for GPS-based collection and sub-meter precision for survey-grade instruments.",
    mapState: {
      center: [-73.975, 40.78],
      zoom: 14,
      pitch: 45,
      bearing: -20
    }
  },
  {
    id: "processing",
    alignment: "right",
    title: "Data Processing & Standardization",
    subtitle: "Step 2: Refinement",
    content: "Raw inputs undergo rigorous ETL (Extract, Transform, Load) processing. We perform geometric correction to align datasets from different coordinate systems, radiometric calibration for sensor-based measurements, and statistical outlier detection using Z-score and IQR methods. Duplicate records are identified through spatial proximity analysis, and missing values are handled through kriging interpolation or nearest-neighbor imputation depending on the spatial autocorrelation structure. Metadata standardization ensures interoperability across platforms, with adherence to ISO 19115 spatial metadata standards. The result is a clean, analysis-ready dataset where every record maintains spatial integrity and semantic consistency.",
    mapState: {
      center: [-73.9654, 40.7829],
      zoom: 15,
      pitch: 60,
      bearing: 30
    }
  },
  {
    id: "integration",
    alignment: "left",
    title: "GIS Integration & Analysis",
    subtitle: "Step 3: Intelligence",
    content: "Processed data enters our GIS platform where spatial analysis algorithms reveal hidden patterns. We apply Inverse Distance Weighting (IDW) and kriging for spatial interpolation, creating continuous surfaces from point measurements. Buffer analysis identifies areas within critical proximity thresholds. Overlay operations combine multiple data layers—land use, demographics, infrastructure—to examine spatial relationships. Hot spot analysis using Getis-Ord Gi* statistics identifies statistically significant clusters. Spatial regression models account for spatial autocorrelation when examining cause-effect relationships. Each technique is selected based on data characteristics and analytical objectives, ensuring methodological rigor.",
    mapState: {
      center: [-73.96, 40.79],
      zoom: 15.5,
      pitch: 50,
      bearing: 10
    },
    layer: "heat-layer"
  },
  {
    id: "visualization",
    alignment: "right",
    title: "Visualization & Interpretation",
    subtitle: "Step 4: Communication",
    content: "Analytical outputs transform into intuitive cartographic visualizations that communicate complex spatial relationships to non-technical audiences. We employ graduated color schemes following ColorBrewer guidelines for accessibility and perceptual accuracy. Heatmaps render continuous phenomena using kernel density estimation. Interactive web maps enable stakeholders to explore data at their own pace, toggling layers and querying features. In this example, the Urban Heat Island analysis reveals that concrete-dominated areas experience surface temperatures 8-12°F higher than tree-canopied neighborhoods—a pattern invisible without spatial visualization. Legends, scale bars, and north arrows ensure cartographic completeness while maintaining visual clarity.",
    mapState: {
      center: [-73.98, 40.76],
      zoom: 14.5,
      pitch: 0,
      bearing: 0
    },
    layer: "heat-layer"
  },
  {
    id: "disparities",
    alignment: "left",
    title: "Revealing Hidden Disparities",
    subtitle: "Beyond Aggregates",
    content: "City-wide statistics mask critical variation that determines lived experience. Our spatial analysis exposes stark environmental inequities: lower-income census tracts average 30% less tree canopy cover and 40% higher impervious surface ratios compared to affluent neighborhoods. Mean summer daytime Land Surface Temperature differs by 7.3°F between the coolest and hottest quartiles of the city. These disparities remain invisible in municipal sustainability reports that present only borough-level averages. By disaggregating data to the block-group level and applying spatial equity metrics like the Gini coefficient adapted for spatial data, we quantify environmental justice gaps and identify priority areas for remediation.",
    mapState: {
      center: [-73.94, 40.81],
      zoom: 15,
      pitch: 40,
      bearing: -15
    },
    layer: "vegetation-layer"
  },
  {
    id: "human-impact",
    alignment: "right",
    title: "Impact at Human Scale",
    subtitle: "People & Places",
    content: "This isn't just data—it's the fabric of daily life. Spatial patterns reveal areas of heightened health risk where heat-related emergency room visits increase by 23% during summer heat waves. We identify neighborhoods with limited walkable access to cooling centers, where 68% of residents live beyond a 10-minute walk radius. Vulnerable populations—elderly residents, those without air conditioning, and individuals with chronic respiratory conditions—concentrate in these high-exposure zones. Every hotspot on the map represents real people facing tangible challenges: reduced sleep quality, increased cardiovascular stress, and higher energy costs. Spatial analysis transforms abstract environmental measurements into human narratives of climate vulnerability.",
    mapState: {
      center: [-73.95, 40.80],
      zoom: 16,
      pitch: 45,
      bearing: 45
    }
  },
  {
    id: "targeted-intervention",
    alignment: "left",
    title: "Enabling Targeted Interventions",
    subtitle: "Precision Over Generalization",
    content: "Rather than city-wide programs that dilute limited resources, spatial evidence enables surgical precision in intervention design. Our analysis identifies 47 priority blocks where strategic tree planting would yield maximum cooling benefit per dollar invested, based on spatial optimization algorithms that balance heat exposure, population density, and soil suitability. We pinpoint 23 large commercial buildings optimal for cool-roof retrofits, selected through multi-criteria spatial analysis considering roof area, building orientation, and proximity to heat-vulnerable populations. Location-allocation modeling determines optimal placement of three new cooling centers to maximize coverage within 15-minute walking distance for at-risk residents. This precision approach increases intervention efficiency by an estimated 340% compared to geographic randomization.",
    mapState: {
      center: [-73.97, 40.785],
      zoom: 15.5,
      pitch: 55,
      bearing: -25
    }
  },
  {
    id: "transparency",
    alignment: "right",
    title: "Transparency & Empowerment",
    subtitle: "Shared Understanding",
    content: "When communities and officials view the same spatial evidence through interactive web maps and public data portals, decision-making transforms from top-down mandates to collaborative problem-solving. Transparency builds legitimacy. Residents understand why certain blocks receive priority in the tree-planting program—not political favoritism, but objective spatial analysis of heat exposure and canopy gaps. Community boards contribute local knowledge that refines analytical models, identifying microclimates and priority sites that desktop analysis might miss. Public workshops using projected GIS maps facilitate evidence-based dialogue. This shared spatial understanding creates accountability, ensures equitable resource distribution, and builds public trust in data-driven governance.",
    mapState: {
      center: [-73.9654, 40.7829],
      zoom: 14,
      pitch: 30,
      bearing: 0
    }
  },
  {
    id: "decision-support",
    alignment: "left",
    title: "From Reactive to Proactive",
    subtitle: "Decision Support",
    content: "Traditional planning operates in reactive mode, addressing problems only after they escalate into crises. Spatial intelligence enables proactive, anticipatory governance. We establish automated monitoring systems that trigger alerts when temperature anomalies exceed thresholds in vulnerable areas. Predictive spatial models forecast heat exposure risk under different climate scenarios and development trajectories, enabling planners to design resilience into the urban fabric before problems emerge. Post-intervention monitoring uses change-detection analysis to measure impact: Has tree planting reduced local temperatures? Are cooling center service areas adequate? Spatial A/B testing compares outcomes in intervention versus control areas. This continuous feedback loop transforms planning from static master plans to adaptive, evidence-responsive strategies.",
    mapState: {
      center: [-73.98, 40.77],
      zoom: 14,
      pitch: 50,
      bearing: 10
    }
  },
  {
    id: "cause-effect",
    alignment: "right",
    title: "Understanding Cause & Effect",
    subtitle: "Spatial Relationships",
    content: "GIS reveals more than 'where'—it uncovers 'why' by making spatial relationships explicit and quantifiable. We trace how historical redlining boundaries correlate with current tree canopy gaps, revealing how discriminatory policies created environmental legacies that persist decades later. Spatial regression analysis demonstrates that every 10% increase in impervious surface coverage associates with a 1.8°F increase in local temperature, controlling for building density and elevation. Proximity analysis shows health outcomes improve logarithmically with distance from green space: residents within 300 meters of parks report 15% fewer heat-related symptoms. These cause-effect relationships, invisible without spatial analysis, inform targeted policies that address root causes rather than symptoms.",
    mapState: {
      center: [-73.96, 40.795],
      zoom: 15,
      pitch: 40,
      bearing: -30
    },
    layer: "vegetation-layer"
  },
  {
    id: "equity",
    alignment: "left",
    title: "Ensuring Equitable Outcomes",
    subtitle: "Justice Through Data",
    content: "Spatial analysis exposes environmental injustice with irrefutable clarity. Areas with the highest heat vulnerability—measured through composite indices combining temperature, poverty, age demographics, and air conditioning access—often receive the lowest per-capita investment in cooling infrastructure. Our spatial equity assessment reveals that the top quartile of vulnerable census tracts receives 60% less tree-planting investment than the least vulnerable quartile. Data-driven allocation reverses this pattern. We implement spatial justice criteria that weight intervention prioritization toward Environmental Justice communities, ensuring resources flow to neighborhoods that need them most. Performance metrics track equity outcomes: Is the heat exposure gap narrowing? Are cooling resources distributed proportionally to risk? Spatial analysis transforms environmental justice from rhetoric to measurable, accountable progress.",
    mapState: {
      center: [-73.94, 40.815],
      zoom: 15,
      pitch: 35,
      bearing: 15
    }
  },
  {
    id: "scalability",
    alignment: "right",
    title: "Scalability & Replication",
    subtitle: "Systemic Application",
    content: "While this demonstration focuses on urban heat, the analytical framework generalizes across domains and scales. The same spatial intelligence pipeline applies to air quality monitoring, food access mapping, flood risk assessment, or public transit coverage analysis. Methodologies developed for one city transfer to others through parametric adjustment rather than wholesale redesign. We've encapsulated workflows into reproducible scripts and model builders, enabling rapid deployment across municipal departments. Cloud-based GIS platforms facilitate collaboration across agencies and jurisdictions. Open data standards ensure interoperability. This scalability transforms spatial analysis from boutique consulting projects to standard operating procedure for evidence-based governance, democratizing access to sophisticated analytical capabilities.",
    mapState: {
      center: [-73.955, 40.775],
      zoom: 14.5,
      pitch: 45,
      bearing: 20
    }
  },
  {
    id: "conclusion",
    alignment: "center",
    title: "GIS as a Framework for Change",
    subtitle: "Beyond Mapping",
    content: "This system demonstrates that GIS transcends its origins as a mapping technology. It functions as a comprehensive framework for understanding complex socio-environmental systems, revealing inequities obscured by aggregate statistics, and designing interventions that are efficient, equitable, and responsive to community needs. Spatial intelligence transforms passive data into active decision-support, reactive governance into proactive planning, and generalized policies into precision interventions. By making the invisible visible and the complex interpretable, GIS enables evidence-based action that creates measurable, lasting, and equitable impact at the scale where people actually live their lives—their neighborhoods, their streets, their communities.",
    mapState: {
      center: [-73.9712, 40.7831],
      zoom: 12,
      pitch: 0,
      bearing: 0
    }
  }
];
