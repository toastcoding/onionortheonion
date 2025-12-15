// src/components/modal/LevelUpModal.tsx
import ModalPortal from "./ModalPortal";
import "./LevelUpModal.css";

interface Props {
  stage: 2 | 3 | 4;
  onionName?: string;
  onClose: () => void;
}

export default function LevelUpModal({ stage, onionName, onClose }: Props) {
  const message =
    stage === 2
      ? "🌱 어린이 양파로 성장했어요!"
      : stage === 3
      ? "🌿 청소년 양파로 성장했어요!"
      : `🎉 성체 양파 완성!\n${onionName ?? ""} 컬렉션에 저장되었습니다`;

  return (
    <ModalPortal>
      <div className="modal-backdrop">
        <div className="modal-card">
          <h2>{message}</h2>
          <button onClick={onClose}>확인</button>
        </div>
      </div>
    </ModalPortal>
  );
}
