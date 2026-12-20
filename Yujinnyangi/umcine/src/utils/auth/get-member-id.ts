// 서버의 내 정보 응답에는 memberId가 없어서 JWT payload의 sub에서 꺼내 써요.
// 화면 표시용으로만 쓰고, 실제 권한 검증은 서버가 해요.
export function getMemberIdFromToken(accessToken: string | null) {
  if (!accessToken) return null;

  try {
    const payload = accessToken.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((char) => "%" + char.charCodeAt(0).toString(16).padStart(2, "0"))
        .join(""),
    );
    const memberId = Number(JSON.parse(json).sub);

    return Number.isInteger(memberId) && memberId > 0 ? memberId : null;
  } catch {
    return null;
  }
}
