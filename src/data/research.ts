export const researchSummary =
  'I work on systems and distributed computing, focusing on serverless (FaaS) scheduling and cloud-edge runtimes. My undergraduate work built parallel runtimes and machine-learning-augmented schedulers to improve tail latency, along with high-performance communication libraries for Python.';

export interface ResearchProject {
  title: string;
  summary: string;
  venues: string;
  links: { label: string; url: string }[];
}

export const researchProjects: ResearchProject[] = [
  {
    title: 'ComFaaS-ML',
    summary: 'A machine-learning-augmented FaaS scheduler on the ComFaaS runtime. Latency regression, ML-guided pruning of candidate nodes, and a reranking stage for p95-aware placement in heterogeneous cloud-edge systems.',
    venues: 'CCIOT 2025',
    links: [{ label: 'GitHub', url: 'https://github.com/judahn02/ComFaaS-ML' }],
  },
  {
    title: 'ComFaaS',
    summary: 'A dynamic cloud-edge FaaS runtime in Java/C that runs Python functions in isolated environments, with per-node profiling, cold-start mitigation, routing heuristics, and adaptive load distribution.',
    venues: 'CCIOT 2023, CCIOT 2024, ICICT 2024',
    links: [{ label: 'GitHub', url: 'https://github.com/judahn02/ComFaaS' }],
  },
  {
    title: 'mpiPython',
    summary: 'A Python collective communication library for MPI built on the CPython C API, with performance comparable to mpi4py. Downloaded more than 19,300 times as of late 2025.',
    venues: 'ICICT 2023, ICICT 2024, CCIOT 2024',
    links: [{ label: 'PyPI', url: 'https://pypi.org/project/mpiPython' }],
  },
  {
    title: 'HPPython',
    summary: 'An HPspmd-style data-parallel language model for Python with distributed lists, distributed loops, and on-constructs for SPMD programming.',
    venues: 'ISCAI 2023',
    links: [],
  },
];

export interface Publication {
  authors: string;
  year: number;
  title: string;
  venue: string;
  doi?: string;
  note?: string;
}

export const publications: Publication[] = [
  {
    authors: 'Judah J. Nava, Jaden Jinu Lee, and Hanku Lee',
    year: 2025,
    title: 'Machine Learning-Augmented FaaS Scheduling on the Edge-Cloud Continuum',
    venue: "CCIOT '25, ACM, 99–107",
    doi: '10.1145/3785520.3785534',
  },
  {
    authors: 'Jaden Jinu Lee, Judah J. Nava, and Hanku Lee',
    year: 2025,
    title: 'ComFaaS: A Dynamic Approach to Edge and Cloud Computing with Function-as-a-Service',
    venue: "CCIOT '24, ACM, 53–59",
    doi: '10.1145/3704304.3704312',
  },
  {
    authors: 'Jaden Jinu Lee, Judah J. Nava, and Hanku Lee',
    year: 2025,
    title: 'mpiPython: A Streamlined Python Collective Communication Library to MPI',
    venue: "CCIOT '24, ACM, 128–135",
    doi: '10.1145/3704304.3704321',
  },
  {
    authors: 'Jaden Jinu Lee, Judah J. Nava, and Hanku Lee',
    year: 2024,
    title: 'ComFaaS Distributed: Edge Computing with Function-as-a-Service in Parallel Cloud Environments',
    venue: "ICICT '24, IEEE, 133–138",
    doi: '10.1109/ICICT62343.2024.00027',
  },
  {
    authors: 'Judah J. Nava, Jaden Jinu Lee, and Hanku Lee',
    year: 2024,
    title: 'mpiPython: Extensions of Collective Operations',
    venue: "ICICT '24, IEEE, 468–478",
    doi: '10.1109/ICICT62343.2024.00082',
    note: 'Best Paper and Presentation Award',
  },
  {
    authors: 'Judah J. Nava, Jaden Jinu Lee, and Hanku Lee',
    year: 2024,
    title: 'HPPython: Extending Python with HPspmd for Data Parallel Programming',
    venue: "ISCAI '23, ACM, 91–94",
    doi: '10.1145/3640771.3643711',
  },
  {
    authors: 'Jaden Jinu Lee, Judah J. Nava, and Hanku Lee',
    year: 2023,
    title: 'ComFaaS: Comparative Analysis of Edge Computing with Function-as-a-Service',
    venue: "CCIOT '23, ACM, 84–90",
    doi: '10.1145/3627345.3627358',
  },
  {
    authors: 'Judah J. Nava, Jaden Jinu Lee, and Hanku Lee',
    year: 2023,
    title: 'mpiPython: Prospects for Node Performance',
    venue: "ICICT '23, IEEE, 182–187",
    doi: '10.1109/ICICT58900.2023.00038',
  },
];
