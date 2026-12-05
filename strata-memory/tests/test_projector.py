"""Tests for 3D semantic embedding projection."""

import numpy as np

from strata.projector import compute_pca_3d, parse_pgvector


def test_parse_pgvector_string_and_list():
    arr_from_str = parse_pgvector("[0.1, -0.2, 0.3]")
    assert arr_from_str.dtype == np.float32
    assert np.allclose(arr_from_str, [0.1, -0.2, 0.3])

    arr_from_list = parse_pgvector([1.0, 2.0, 3.0])
    assert arr_from_list.dtype == np.float32
    assert np.allclose(arr_from_list, [1.0, 2.0, 3.0])


def test_compute_pca_3d_empty_and_single():
    coords_empty, var_empty = compute_pca_3d([])
    assert coords_empty.shape == (0, 3)
    assert var_empty == [0.0, 0.0, 0.0]

    coords_one, var_one = compute_pca_3d(["[1.0, 0.0, 0.0, 0.0]"])
    assert coords_one.shape == (1, 3)
    assert np.allclose(coords_one, [[0.0, 0.0, 0.0]])
    assert var_one == [1.0, 0.0, 0.0]


def test_compute_pca_3d_projects_and_normalizes():
    rng = np.random.default_rng(42)
    vecs = [rng.normal(size=768).tolist() for _ in range(12)]
    coords, ratios = compute_pca_3d(vecs, sphereize=True)

    assert coords.shape == (12, 3)
    assert np.max(np.abs(coords)) <= 1.0 + 1e-6
    assert len(ratios) == 3
    assert ratios[0] >= ratios[1] >= ratios[2] >= 0.0
    assert sum(ratios) <= 1.0 + 1e-4
