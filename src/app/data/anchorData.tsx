export interface AnchorData {
  id: string;
  label?: string;
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
    inset?: string;
  };
  isFlagged?: boolean;
  popup?: {
    title: string;
    number: number;
    imageSrc?: string;
    content: React.ReactNode;
    sourceUrl?: string;
  };
}

export const anchors: AnchorData[] = [
  {
    id: 'circularity-window',
    label: ' Circularity window of energy transition',
    position: {
      inset: '21.15% 73.39% 74.09% 11.17%',
    },
    popup: {
      title: ' Circularity window due to energy transition',
      number: 1,
      imageSrc: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
      content: (
        <div className="flex flex-col gap-[20px] w-full">
          <div className="text-[12px]">
            <p className="font-['Open_Sans:Bold',sans-serif] font-bold leading-[normal] mb-2">
              Where is it starting?
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li className="leading-[normal]">
                Early rollouts in Europe, the US, and China are seeing the most activity in battery retirement, recycling, and second-life repurposing centres [Transportenevironment, 2024].
              </li>
              <li className="leading-[normal]">
                First generation wind turbines are approaching end-of-life in regions that pioneered wind energy, especially in Europe. Notable countries with the oldest wind farms are having large-scale decommissioning, repowering, or lifetime extension projects underway. In particular, Europe expects 38 GW of onshore wind to reach a 20-year operational life by 2025
              </li>
            </ul>
          </div>
          <div className="text-[11px]">
            <p className="font-['Open_Sans:Bold',sans-serif] font-bold leading-[normal] mb-2">
              Typical life cycle
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li className="leading-[normal]">
                End-of-life for first generation EV batteries and wind turbines is starting now (2025) in Europe, US, and China—regions with the earliest large-scale deployments of these technologies. 'China's retired power batteries will hit 1.04 million tonnes in 2025 and may surge to 3.5 million tonnes by 2030.'[Chinadailyhk,2025]
              </li>
              <li className="leading-[normal]">
                First generation EV battery life is typically 8-15 years in vehicles, with repurposing for stationary storage adding up to 20 more years.
              </li>
            </ul>
          </div>
        </div>
      ),
      sourceUrl: 'https://www.transportenvironment.org/articles/from-waste-to-value-the-potential-for-battery-recycling-in-europe',
    },
  },
  {
    id: 'three-drivers',
    label: 'Three drivers leads to broader motivations',
    position: {
      inset: '85.7% 79.45% 9.54% 5.12%',
    },
    popup: {
      title: 'Three drivers leads to broader motivations',
      number: 2,
      imageSrc: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
      content: (
        <div className="text-[12px] space-y-3">
          <p className="leading-[normal]">
            The convergence of declining resource efficiency, geopolitical tensions, and systemic demand drives creates a powerful imperative for critical materials management.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li className="leading-[normal]">
              <strong>Declining Resource Efficiency:</strong> As ore grades decrease globally, more energy and resources are needed to extract the same amount of critical materials.
            </li>
            <li className="leading-[normal]">
              <strong>Geopolitical Tension:</strong> Supply chain vulnerabilities and concentrated production in specific regions create strategic risks.
            </li>
            <li className="leading-[normal]">
              <strong>Systemic Demand Drive:</strong> The energy transition requires unprecedented volumes of critical materials, far exceeding historical production levels.
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: '3r-principals',
    label: '3R principals',
    position: {
      inset: '10.84% 36.89% 84.41% 47.68%',
    },
    popup: {
      title: '3R Principals: Reduce, Reuse, Recycle',
      number: 3,
      imageSrc: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80',
      content: (
        <div className="text-[12px] space-y-3">
          <p className="leading-[normal]">
            The circular economy framework for critical materials follows three key principles:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li className="leading-[normal]">
              <strong>Reduce:</strong> Minimize material consumption through efficient design, product longevity, and demand management.
            </li>
            <li className="leading-[normal]">
              <strong>Reuse:</strong> Extend product lifecycles through repair, refurbishment, and repurposing for secondary applications.
            </li>
            <li className="leading-[normal]">
              <strong>Recycle:</strong> Recover and process end-of-life materials to create secondary raw materials for new products.
            </li>
          </ul>
          <p className="leading-[normal]">
            These principles work in hierarchy, with reduction being the most effective strategy, followed by reuse, and finally recycling.
          </p>
        </div>
      ),
    },
  },
  {
    id: 'regulatory-leadership',
    label: 'Shifting Regulatory Leadership in the EU',
    position: {
      inset: '59.35% 51.65% 35.89% 32.92%',
    },
    popup: {
      title: 'Shifting Regulatory Leadership in the EU',
      number: 4,
      imageSrc: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80',
      content: (
        <div className="text-[12px] space-y-3">
          <p className="leading-[normal]">
            The European Union is establishing itself as a global leader in critical materials regulation and circular economy policies.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li className="leading-[normal]">
              The EU Battery Regulation introduces mandatory recycled content requirements and collection targets.
            </li>
            <li className="leading-[normal]">
              The Critical Raw Materials Act aims to strengthen EU supply chains and increase domestic processing capacity.
            </li>
            <li className="leading-[normal]">
              Extended Producer Responsibility (EPR) schemes are being expanded to cover more products containing critical materials.
            </li>
            <li className="leading-[normal]">
              Digital product passports will enable better tracking and recycling of materials throughout product lifecycles.
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: 'copper-role',
    label: 'Pivoting role of Copper',
    position: {
      inset: '0% 0% 95.24% 84.56%',
    },
    popup: {
      title: 'The Pivoting Role of Copper in Energy Transition',
      number: 5,
      imageSrc: 'https://images.unsplash.com/photo-1611171711912-e48f0c3c72af?w=800&q=80',
      content: (
        <div className="text-[12px] space-y-3">
          <p className="leading-[normal]">
            Copper plays a critical role in the energy transition as the foundation of electrical infrastructure.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li className="leading-[normal]">
              Electric vehicles contain 3-4 times more copper than internal combustion engine vehicles.
            </li>
            <li className="leading-[normal]">
              Renewable energy systems require significantly more copper per megawatt than fossil fuel plants.
            </li>
            <li className="leading-[normal]">
              Global copper demand is projected to double by 2050 to support electrification goals.
            </li>
            <li className="leading-[normal]">
              Recycling copper is highly efficient, with minimal quality loss, making it ideal for circular economy approaches.
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: 'long-term-demands',
    label: 'Long-term demands pulling',
    position: {
      inset: '64.11% 3.33% 31.14% 81.23%',
    },
    popup: {
      title: 'Long-term Demands Pulling Markets Forward',
      number: 6,
      imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      content: (
        <div className="text-[12px] space-y-3">
          <p className="leading-[normal]">
            Sustained long-term demand for critical materials is reshaping global supply chains and investment patterns.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li className="leading-[normal]">
              Climate commitments and net-zero targets create predictable, decades-long demand signals.
            </li>
            <li className="leading-[normal]">
              Infrastructure modernization requires massive material inputs across electrification, digitalization, and renewable energy.
            </li>
            <li className="leading-[normal]">
              Emerging markets' development trajectories will add significant demand pressure.
            </li>
            <li className="leading-[normal]">
              Investment in mining, processing, and recycling infrastructure is accelerating to meet anticipated demand.
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: 'mining-scenes',
    label: 'Behind-the-scenes of mining',
    position: {
      inset: '95.39% 10.18% 0% 74.38%',
    },
    isFlagged: true,
    popup: {
      title: 'Behind-the-Scenes of Mining Operations',
      number: 7,
      imageSrc: 'https://images.unsplash.com/photo-1565031491910-e57fac031c41?w=800&q=80',
      content: (
        <div className="text-[12px] space-y-3">
          <p className="leading-[normal]">
            Modern mining operations face increasing complexity balancing production needs with environmental and social considerations.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li className="leading-[normal]">
              <strong>Environmental Impact:</strong> Mining operations must manage water usage, habitat disruption, and carbon emissions while meeting production targets.
            </li>
            <li className="leading-[normal]">
              <strong>Social License:</strong> Community engagement and benefit-sharing are essential for maintaining operational permissions.
            </li>
            <li className="leading-[normal]">
              <strong>Technology Integration:</strong> Automation, AI, and remote operations are transforming mining efficiency and safety.
            </li>
            <li className="leading-[normal]">
              <strong>Declining Ore Grades:</strong> Extracting materials from lower-grade ores requires more energy and generates more waste.
            </li>
          </ul>
        </div>
      ),
    },
  },
];
