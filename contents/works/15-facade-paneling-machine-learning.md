---
slug: facade-paneling-machine-learning
number: 15
title: Optimising Façade Paneling with Machine Learning
titleKo: 기계학습 알고리즘을 활용한 입면 패널링 최적화
description: CP 메쉬와 K-평균 군집화로 비정형 곡면의 패널 종류 수를 예산에 맞춰 조절한다.
category: computational
visuals:
  - { caption: Hexagonal Panels, ratio: "4/3" }
  - { caption: Panel Clusters, ratio: "4/3" }
drawings:
  - { caption: Workflow Diagram, ratio: "16/9" }
  - { caption: CP Mesh, ratio: "4/3" }
textEn: |
  To panelize naturally curved surfaces, a CP mesh (Circle Packing Mesh: a triangular mesh whose faces' incircles form a packing) panelizes them effectively. This project groups six of these triangles to form hexagonal panels.

  The K-means algorithm is a clustering algorithm used in unsupervised learning. It sorts the given data into K clusters, each made of data with similar characteristics. Here the number of distinct panels is set as the hyperparameter K, which controls how many fabrication modules are needed to realize the surface.

  Hexagonal panels of the same color can be mass-produced in the same shape. As a result, how accurately a free-form shape is realized can be adjusted to the budget.
---

자연스러운 곡면 형태에 패널작업을 하기 위해선 CP 메쉬(Circle Packing Mesh: 각 면의 내접원이 패킹을 형성하는 새로운 삼각형 메쉬)라는 방법을 사용하면 효과적으로 패널링할 수 있습니다. 본 프로젝트는 이런 삼각형을 6개를 모아서 결과적으로 육각형의 패널을 형성합니다.

K-평균 알고리즘은 비지도 학습에서 사용하는 군집화 알고리즘입니다. 주어진 데이터를 K개의 군집으로 분류하는 데 사용하며, 각 군집은 서로 유사한 특성을 가진 데이터들로 구성됩니다. 본 프로젝트에서는 동일한 패널의 갯수를 하이퍼 파라미터 K로 지정하여 곡면을 구현하는 데 적절한 제작 모듈의 갯수를 조절할 수가 있습니다.

서로 동일한 색상의 육각패널은 동일한 형태로 반복 생산 가능합니다. 결과적으로 비정형 형태에 대한 구현 정확도를 예산에 따라 조절이 가능합니다.
