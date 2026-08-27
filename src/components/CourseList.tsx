import type { Course } from "../types/course";
import type { LoadState } from "../api/useCourses";

interface CourseListProps {
  courses: Course[];
  state: LoadState;
  errorMessage: string;
  onRetry: () => void;

  // Dùng cho trang quản lý
  onEdit?: (course: Course) => void;
  onDelete?: (course: Course) => void;

  // Dùng cho trang đăng ký môn học
  onRegister?: (course: Course) => void;
  registeringId?: number | null;
}

export default function CourseList({
  courses,
  state,
  errorMessage,
  onRetry,
  onEdit,
  onDelete,
  onRegister,
  registeringId,
}: CourseListProps) {

  if (state === "loading") {
    return (
      <p className="muted">
        Dang tai danh sach mon hoc...
      </p>
    );
  }

  if (state === "error") {
    return (
      <div className="error-panel">
        <p className="error-text">
          {errorMessage}
        </p>

        <button className="btn" onClick={onRetry}>
          Thu lai
        </button>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <p className="muted">
        Khong tim thay mon hoc nao phu hop.
      </p>
    );
  }

  // Có onEdit + onDelete => đây là trang quản lý môn học
  const showManagementActions =
    Boolean(onEdit && onDelete);

  // Có onRegister => đây là trang đăng ký môn học
  const showRegisterAction =
    Boolean(onRegister);

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Ten mon hoc</th>
            <th>Tin chi</th>
            <th>So cho con lai</th>

            {showManagementActions || showRegisterAction ? (
              <th>Thao tac</th>
            ) : null}
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => {

            const isFull =
              course.soChoConLai <= 0;

            const isRegistering =
              registeringId === course.id;

            return (
              <tr key={course.id}>

                <td>
                  {course.id}
                </td>

                <td>
                  {course.tenMonHoc}
                </td>

                <td>
                  {course.soTinChi}
                </td>

                <td
                  className={
                    isFull ? "no-seats" : ""
                  }
                >
                  {course.soChoConLai} / {course.soChoToiDa}
                </td>

                {/* =========================
                    TRANG QUẢN LÝ MÔN HỌC
                   ========================= */}
                {showManagementActions ? (
                  <td className="action-cell">

                    <button
                      className="btn small"
                      onClick={() =>
                        onEdit?.(course)
                      }
                    >
                      Sua
                    </button>

                    <button
                      className="btn danger small"
                      onClick={() =>
                        onDelete?.(course)
                      }
                    >
                      Xoa
                    </button>

                  </td>
                ) : null}


                {/* =========================
                    TRANG ĐĂNG KÝ MÔN HỌC
                   ========================= */}
                {showRegisterAction ? (
                  <td className="action-cell">

                    {isFull ? (

                      <button
                        className="btn small"
                        disabled
                      >
                        Het cho
                      </button>

                    ) : (

                      <button
                        className="btn small"
                        onClick={() =>
                          onRegister?.(course)
                        }
                        disabled={isRegistering}
                      >
                        {isRegistering
                          ? "Dang dang ky..."
                          : "Dang ky"}
                      </button>

                    )}

                  </td>
                ) : null}

              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}