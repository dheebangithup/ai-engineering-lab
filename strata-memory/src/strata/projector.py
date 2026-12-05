"""Server-side dimensionality reduction for the 3D Semantic Embedding Projector."""

from typing import Any, List, Sequence, Tuple
import numpy as np


def parse_pgvector(raw: Any) -> np.ndarray:
    """Convert a pgvector text or sequence representation into a float32 1D array."""
    if isinstance(raw, np.ndarray):
        return raw.astype(np.float32, copy=False)
    if isinstance(raw, (list, tuple)):
        return np.asarray(raw, dtype=np.float32)
    if isinstance(raw, str):
        stripped = raw.strip()
        if stripped.startswith("[") and stripped.endswith("]"):
            stripped = stripped[1:-1]
        if not stripped:
            return np.zeros(0, dtype=np.float32)
        return np.fromstring(stripped, sep=",", dtype=np.float32)
    raise ValueError(f"Unsupported embedding representation: {type(raw)}")


def compute_pca_3d(
    vectors: Sequence[Any],
    sphereize: bool = True,
) -> Tuple[np.ndarray, List[float]]:
    """Project N x D vectors into normalized 3D PCA coordinates in [-1, 1].

    Args:
        vectors: Sequence of raw embeddings (strings or numeric sequences).
        sphereize: When True, L2-normalize each vector before centering so
            PCA reflects cosine geometry (matching TensorFlow Projector's
            "Sphereize data" option).

    Returns:
        coords: (N, 3) float32 array scaled to [-1, 1].
        variance_explained: List of 3 variance ratios for PC1, PC2, PC3.
    """
    n = len(vectors)
    if n == 0:
        return np.zeros((0, 3), dtype=np.float32), [0.0, 0.0, 0.0]

    mat = np.vstack([parse_pgvector(v) for v in vectors]).astype(np.float32, copy=False)

    if sphereize:
        norms = np.linalg.norm(mat, axis=1, keepdims=True)
        norms = np.where(norms > 1e-12, norms, 1.0)
        mat = mat / norms

    if n == 1:
        return np.zeros((1, 3), dtype=np.float32), [1.0, 0.0, 0.0]

    centered = mat - mat.mean(axis=0, keepdims=True)
    _, s, vt = np.linalg.svd(centered, full_matrices=False)

    k = min(3, vt.shape[0])
    projected = centered @ vt[:k].T
    if k < 3:
        projected = np.pad(projected, ((0, 0), (0, 3 - k)), mode="constant")

    max_extent = float(np.max(np.abs(projected)))
    if max_extent > 1e-9:
        projected = projected / max_extent

    total_var = float(np.sum(s ** 2))
    if total_var > 1e-12:
        ratios = [round(float((s[i] ** 2) / total_var), 4) if i < len(s) else 0.0 for i in range(3)]
    else:
        ratios = [0.0, 0.0, 0.0]

    return projected.astype(np.float32, copy=False), ratios
