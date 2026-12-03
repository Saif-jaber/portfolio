import { useLocation, useNavigate } from 'react-router-dom';
import { focusTargetHeading, scrollToTarget } from './smooth';

export function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (id: string) => {
    if (location.pathname === '/') {
      const target = `#${id}`;
      scrollToTarget(target);
      focusTargetHeading(target);
      return;
    }
    navigate('/', { state: { scrollTo: id } });
  };
}
