type RemoteProcessorProps = {
  value: string;
};

declare module 'vite_remote/Button' {
  import type { ComponentType } from 'react';

  const MetricsRemote: ComponentType<RemoteProcessorProps>;
  export default MetricsRemote;
}

declare module 'vite_webpack/Image' {
  import type { ComponentType } from 'react';

  const SlugRemote: ComponentType<RemoteProcessorProps>;
  export default SlugRemote;
}

declare module 'vite_rspack/Image' {
  import type { ComponentType } from 'react';

  const FingerprintRemote: ComponentType<RemoteProcessorProps>;
  export default FingerprintRemote;
}
